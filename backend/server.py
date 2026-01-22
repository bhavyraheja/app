from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List
from models import BodyPart, LesionType, SkinCondition, AssessmentInput, AssessmentResult
from data import BODY_PARTS, LESION_TYPES, SKIN_CONDITIONS, match_conditions, get_confidence_level


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# API Routes
@api_router.get("/")
async def root():
    return {"message": "Skin Condition Assessment API"}


@api_router.get("/body-parts", response_model=List[BodyPart])
async def get_body_parts():
    """Get all available body parts"""
    return BODY_PARTS


@api_router.get("/lesion-types", response_model=List[LesionType])
async def get_lesion_types():
    """Get all lesion types"""
    return LESION_TYPES


@api_router.post("/assess", response_model=AssessmentResult)
async def create_assessment(input: AssessmentInput):
    """
    Create a new skin condition assessment based on user input
    """
    # Match possible conditions
    possible_conditions = match_conditions(input.lesion_types, input.lesion_count)
    
    # Determine confidence level
    confidence = get_confidence_level(len(possible_conditions))
    
    # Create assessment result
    result = AssessmentResult(
        assessment_data=input,
        possible_conditions=possible_conditions,
        confidence_level=confidence
    )
    
    # Store in database
    doc = result.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    doc['assessment_data'] = dict(doc['assessment_data'])
    doc['possible_conditions'] = [dict(cond) for cond in doc['possible_conditions']]
    
    await db.assessments.insert_one(doc)
    
    return result


@api_router.get("/assessments", response_model=List[AssessmentResult])
async def get_assessments():
    """Get all past assessments"""
    assessments = await db.assessments.find({}, {"_id": 0}).to_list(100)
    return assessments


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()