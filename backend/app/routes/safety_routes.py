from fastapi import APIRouter

router = APIRouter(prefix="/api/safety")

@router.get("/heatmap")
def get_heatmap():

    return [
        {
            "location": "Marina Beach",
            "lat": 13.0500,
            "lng": 80.2824,
            "risk": "safe"
        },
        {
            "location": "Central Station",
            "lat": 13.0827,
            "lng": 80.2707,
            "risk": "medium"
        },
        {
            "location": "T Nagar",
            "lat": 13.0418,
            "lng": 80.2337,
            "risk": "danger"
        }
    ]