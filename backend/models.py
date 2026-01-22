from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone
import uuid


class BodyPart(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    subregions: List[str]


class LesionType(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    description: str


class SkinCondition(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    description: str
    common_symptoms: List[str]
    recommendations: str
    severity: str


class AssessmentInput(BaseModel):
    body_part: str
    subregion: str
    lesion_count: int
    lesion_types: List[str]
    additional_symptoms: Optional[List[str]] = []


class AssessmentResult(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    assessment_data: AssessmentInput
    possible_conditions: List[SkinCondition]
    confidence_level: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    disclaimer: str = "This is not a medical diagnosis. Please consult a healthcare professional for proper evaluation."
