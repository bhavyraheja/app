from typing import List, Dict
from models import BodyPart, LesionType, SkinCondition


# Body parts and their subregions
BODY_PARTS: List[BodyPart] = [
    BodyPart(id="hand", name="Hand", subregions=["Palm", "Back of hand", "Fingers", "Wrist"]),
    BodyPart(id="face", name="Face", subregions=["Forehead", "Cheeks", "Nose", "Chin", "Around eyes"]),
    BodyPart(id="arm", name="Arm", subregions=["Upper arm", "Forearm", "Elbow", "Armpit"]),
    BodyPart(id="leg", name="Leg", subregions=["Thigh", "Shin", "Calf", "Knee", "Ankle"]),
    BodyPart(id="torso", name="Torso", subregions=["Chest", "Abdomen", "Back", "Shoulders"]),
    BodyPart(id="foot", name="Foot", subregions=["Sole", "Top of foot", "Toes", "Heel"]),
]


# Lesion types with descriptions
LESION_TYPES: List[LesionType] = [
    LesionType(id="macule", name="Macule", description="Flat, colored spot (less than 1cm)"),
    LesionType(id="patch", name="Patch", description="Flat, colored area (larger than 1cm)"),
    LesionType(id="papule", name="Papule", description="Small raised bump (less than 1cm)"),
    LesionType(id="plaque", name="Plaque", description="Raised, flat-topped area (larger than 1cm)"),
    LesionType(id="nodule", name="Nodule", description="Solid, raised bump (larger than 1cm)"),
    LesionType(id="vesicle", name="Vesicle", description="Small fluid-filled blister (less than 1cm)"),
    LesionType(id="bulla", name="Bulla", description="Large fluid-filled blister (larger than 1cm)"),
    LesionType(id="pustule", name="Pustule", description="Pus-filled bump"),
    LesionType(id="wheal", name="Wheal", description="Raised, itchy bump (hive)"),
    LesionType(id="scale", name="Scale", description="Flaky, dry skin patches"),
]


# Skin conditions database
SKIN_CONDITIONS: List[SkinCondition] = [
    SkinCondition(
        id="eczema",
        name="Eczema (Atopic Dermatitis)",
        description="A chronic condition causing inflamed, itchy, and dry skin",
        common_symptoms=["patch", "scale", "papule", "vesicle"],
        recommendations="Use moisturizers, avoid triggers, consider consulting a dermatologist for topical treatments.",
        severity="Mild to Moderate"
    ),
    SkinCondition(
        id="psoriasis",
        name="Psoriasis",
        description="An autoimmune condition causing rapid skin cell buildup with scaly patches",
        common_symptoms=["plaque", "scale", "patch"],
        recommendations="Moisturize regularly, use prescribed medications, phototherapy may help. Consult a dermatologist.",
        severity="Moderate to Severe"
    ),
    SkinCondition(
        id="contact_dermatitis",
        name="Contact Dermatitis",
        description="Skin reaction from contact with irritants or allergens",
        common_symptoms=["patch", "vesicle", "papule", "wheal"],
        recommendations="Identify and avoid the trigger, use cool compresses, antihistamines may help. See a doctor if severe.",
        severity="Mild to Moderate"
    ),
    SkinCondition(
        id="acne",
        name="Acne",
        description="Common skin condition with pimples, blackheads, and cysts",
        common_symptoms=["papule", "pustule", "nodule"],
        recommendations="Maintain good hygiene, use non-comedogenic products, consider topical or oral treatments from a dermatologist.",
        severity="Mild to Moderate"
    ),
    SkinCondition(
        id="urticaria",
        name="Urticaria (Hives)",
        description="Raised, itchy welts on the skin from allergic reaction",
        common_symptoms=["wheal", "patch"],
        recommendations="Avoid known allergens, take antihistamines, seek emergency care if breathing is affected.",
        severity="Mild to Severe"
    ),
    SkinCondition(
        id="folliculitis",
        name="Folliculitis",
        description="Inflammation of hair follicles causing small bumps",
        common_symptoms=["papule", "pustule"],
        recommendations="Keep area clean, avoid tight clothing, use antibacterial wash. See doctor if persistent.",
        severity="Mild"
    ),
    SkinCondition(
        id="rosacea",
        name="Rosacea",
        description="Chronic condition causing facial redness and visible blood vessels",
        common_symptoms=["patch", "papule", "pustule"],
        recommendations="Avoid triggers (sun, alcohol, spicy food), use gentle skincare, consult dermatologist for treatment.",
        severity="Mild to Moderate"
    ),
    SkinCondition(
        id="seborrheic_dermatitis",
        name="Seborrheic Dermatitis",
        description="Skin condition causing scaly patches and redness, often on scalp",
        common_symptoms=["scale", "patch", "macule"],
        recommendations="Use medicated shampoos, keep affected areas clean, consult dermatologist for persistent cases.",
        severity="Mild"
    ),
    SkinCondition(
        id="fungal_infection",
        name="Fungal Infection (Ringworm/Tinea)",
        description="Contagious fungal infection causing ring-shaped rashes",
        common_symptoms=["patch", "scale", "papule"],
        recommendations="Use antifungal creams, keep area dry and clean, see doctor if spreading or not improving.",
        severity="Mild to Moderate"
    ),
    SkinCondition(
        id="impetigo",
        name="Impetigo",
        description="Bacterial skin infection causing red sores and blisters",
        common_symptoms=["vesicle", "bulla", "pustule", "patch"],
        recommendations="Keep area clean, use prescribed antibiotics, avoid touching or scratching. Consult a doctor.",
        severity="Moderate"
    ),
]


def match_conditions(lesion_types: List[str], lesion_count: int) -> List[SkinCondition]:
    """
    Match possible skin conditions based on lesion types and count.
    Returns conditions sorted by relevance.
    """
    lesion_set = set(lesion_types)
    scored_conditions = []
    
    for condition in SKIN_CONDITIONS:
        symptom_set = set(condition.common_symptoms)
        # Calculate match score
        overlap = len(lesion_set.intersection(symptom_set))
        
        if overlap > 0:
            # Weight by number of matches and lesion count
            score = overlap
            if lesion_count > 5:
                # More lesions might indicate more severe or widespread conditions
                if condition.severity in ["Moderate", "Moderate to Severe"]:
                    score += 1
            
            scored_conditions.append((score, condition))
    
    # Sort by score descending
    scored_conditions.sort(key=lambda x: x[0], reverse=True)
    
    # Return top 3 conditions or all if less than 3
    return [cond for _, cond in scored_conditions[:3]]


def get_confidence_level(match_count: int) -> str:
    """Determine confidence level based on number of matches"""
    if match_count >= 3:
        return "High"
    elif match_count >= 2:
        return "Moderate"
    else:
        return "Low"
