from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class ContactMessage(BaseModel):
    name: str
    email: str
    phone: str = None
    message: str
    timestamp: datetime = None

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "CyberShield API is running"}

@api_router.post("/contact")
async def send_contact_message(contact: ContactMessage):
    """
    Basit mesaj gönderme endpoint'i - Database kullanmıyor, sadece log'a yazıyor
    """
    contact.timestamp = datetime.utcnow()
    
    # Log the message
    logger.info(f"New contact message received:")
    logger.info(f"Name: {contact.name}")
    logger.info(f"Email: {contact.email}")
    logger.info(f"Phone: {contact.phone}")
    logger.info(f"Message: {contact.message}")
    logger.info(f"Timestamp: {contact.timestamp}")
    
    return {
        "success": True,
        "message": "Mesajınız başarıyla alındı! En kısa sürede size dönüş yapacağız.",
        "data": contact
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)