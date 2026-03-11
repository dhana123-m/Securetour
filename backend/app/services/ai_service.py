def travel_ai(question: str):

    if "safe" in question.lower():
        return "This area has medium safety risk. Avoid traveling alone at night."

    return "Travel safely and follow local guidelines."