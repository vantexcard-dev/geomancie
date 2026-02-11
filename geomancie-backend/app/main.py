from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import datetime
import random

app = FastAPI(
    title="API Géomancie",
    description="API pour l'application de géomancie traditionnelle",
    version="1.0.0"
)

# Configuration CORS pour React Native
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En production, restreindre aux domaines spécifiques
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modèles de données
class UserCreate(BaseModel):
    email: str
    password: str
    name: str
    phone: str

class UserLogin(BaseModel):
    email: str
    password: str

class FaConsultation(BaseModel):
    prenom: str
    nom: str
    npi: Optional[str] = None

class PaymentRequest(BaseModel):
    method: str
    amount: float
    user_id: int

# Données simulées (à remplacer par une vraie base de données)
fake_users_db = []
consultations_db = []

# Signes de Fa disponibles
SIGNES_FA = [
    {
        "signe": "Gbadou",
        "bokonon": "Dossou Kpodjinou",
        "date_fa": "15 Mars 1995",
        "ville": "Abomey",
        "nom_fa": "Kpodjinou",
        "signification": "Force et protection divine",
        "symbole": "⚡"
    },
    {
        "signe": "Yékou",
        "bokonon": "Hounnon Behanzin",
        "date_fa": "22 Juin 1988",
        "ville": "Ouidah",
        "nom_fa": "Hountondji",
        "signification": "Richesse et prospérité",
        "symbole": "💰"
    },
    {
        "signe": "Woli",
        "bokonon": "Sègbèya Gbèdègbé",
        "date_fa": "8 Septembre 1992",
        "ville": "Porto-Novo",
        "nom_fa": "Gbaguidi",
        "signification": "Sagesse et connaissance",
        "symbole": "📚"
    },
    {
        "signe": "Djè",
        "bokonon": "Tovodoun Nouminkpon",
        "date_fa": "3 Décembre 1985",
        "ville": "Cotonou",
        "nom_fa": "Sèdolo",
        "signification": "Amour et harmonie",
        "symbole": "💖"
    }
]

# Routes de l'API
@app.get("/")
async def root():
    return {
        "message": "Bienvenue sur l'API Géomancie Traditionnelle",
        "version": "1.0.0",
        "status": "active"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.datetime.now().isoformat(),
        "service": "geomancie-api"
    }

# Authentification
@app.post("/auth/register")
async def register(user: UserCreate):
    # Vérifier si l'utilisateur existe déjà
    existing_user = next((u for u in fake_users_db if u["email"] == user.email), None)
    if existing_user:
        raise HTTPException(status_code=400, detail="Email déjà utilisé")
    
    # Créer un nouvel utilisateur
    new_user = {
        "id": len(fake_users_db) + 1,
        "email": user.email,
        "name": user.name,
        "phone": user.phone,
        "has_paid": False,
        "created_at": datetime.datetime.now().isoformat()
    }
    
    fake_users_db.append(new_user)
    
    return {
        "message": "Utilisateur créé avec succès",
        "user_id": new_user["id"],
        "user": {
            "id": new_user["id"],
            "email": new_user["email"],
            "name": new_user["name"],
            "phone": new_user["phone"]
        }
    }

@app.post("/auth/login")
async def login(credentials: UserLogin):
    # Simulation de vérification
    user = next((u for u in fake_users_db if u["email"] == credentials.email), None)
    
    if not user:
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")
    
    # En production, vérifier le mot de passe hashé
    return {
        "message": "Connexion réussie",
        "user": {
            "id": user["id"],
            "email": user["email"],
            "name": user["name"],
            "phone": user["phone"],
            "has_paid": user["has_paid"]
        },
        "token": "fake-jwt-token-for-demo"
    }

# Consultation du Fa
@app.post("/fa/consultation")
async def consulter_fa(consultation: FaConsultation):
    # Vérifier que l'utilisateur a payé (simulation)
    # En réalité, vérifier dans la base de données
    
    # Calculer le signe de Fa basé sur le nom
    if consultation.npi:
        # Si NPI fourni, l'utiliser pour le calcul
        seed = consultation.npi
    else:
        # Sinon utiliser le nom et prénom
        seed = f"{consultation.prenom}{consultation.nom}"
    
    # Générer un index déterministe basé sur le seed
    random.seed(seed)
    signe_index = random.randint(0, len(SIGNES_FA) - 1)
    resultat = SIGNES_FA[signe_index]
    
    # Enregistrer la consultation
    consultation_record = {
        "id": len(consultations_db) + 1,
        "prenom": consultation.prenom,
        "nom": consultation.nom,
        "npi": consultation.npi,
        "resultat": resultat,
        "date_consultation": datetime.datetime.now().isoformat()
    }
    consultations_db.append(consultation_record)
    
    return {
        "consultation_id": consultation_record["id"],
        "resultat": resultat,
        "date_consultation": consultation_record["date_consultation"]
    }

# Paiement
@app.post("/payment/process")
async def process_payment(payment: PaymentRequest):
    # Simuler le traitement du paiement
    if payment.amount != 5000:
        raise HTTPException(status_code=400, detail="Montant incorrect")
    
    # Marquer l'utilisateur comme ayant payé
    user = next((u for u in fake_users_db if u["id"] == payment.user_id), None)
    if user:
        user["has_paid"] = True
    
    return {
        "message": "Paiement traité avec succès",
        "payment_id": f"pay_{random.randint(10000, 99999)}",
        "amount": payment.amount,
        "method": payment.method,
        "status": "completed",
        "paid_at": datetime.datetime.now().isoformat()
    }

# Obtenir tous les signes disponibles
@app.get("/fa/signes")
async def get_all_signes():
    return {
        "signes": SIGNES_FA,
        "total": len(SIGNES_FA)
    }

# Historique des consultations (simulation)
@app.get("/users/{user_id}/consultations")
async def get_user_consultations(user_id: int):
    # En réalité, filtrer par user_id
    return {
        "user_id": user_id,
        "consultations": consultations_db[-5:],  # 5 dernières
        "total": len(consultations_db)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)