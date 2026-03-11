import requests
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api/routes")

class RouteRequest(BaseModel):
    from_location: str
    to_location: str


@router.post("/safe-route")
def get_safe_route(data: RouteRequest):

    # Example coordinates for Chennai -> T Nagar
    start = "80.2707,13.0827"
    end = "80.2337,13.0418"

    url = f"http://router.project-osrm.org/route/v1/driving/{start};{end}?overview=full&geometries=geojson"

    response = requests.get(url).json()

    coords = response["routes"][0]["geometry"]["coordinates"]

    # Convert [lng,lat] → [lat,lng] for Leaflet
    leaflet_coords = [[c[1], c[0]] for c in coords]

    return {
        "coordinates": leaflet_coords,
        "distance": response["routes"][0]["distance"],
        "duration": response["routes"][0]["duration"],
        "safety_score": 8.5
    }