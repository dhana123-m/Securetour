from fastapi import FastAPI
from app.database import engine
from app.models import user, sos, scam_report
from app.routes import auth_routes
from app.routes import sos_routes
from app.routes import scam_routes
from fastapi.middleware.cors import CORSMiddleware
from app.routes import safety_routes
from app.routes import safe_route


user.Base.metadata.create_all(bind=engine)


app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"# Vite React frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(sos_routes.router)
app.include_router(scam_routes.router)
app.include_router(safety_routes.router)
app.include_router(safe_route.router)


@app.get("/")
def home():
    return {"message": "Tourism Safety Backend Running"}