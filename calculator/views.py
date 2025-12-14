from django.shortcuts import render
from django.http import JsonResponse
import json
from django.views.decorators.csrf import csrf_exempt

from .utils import calculate_mortgage


def index(request):
    return render(request, "calculator/index.html")

@csrf_exempt
def calculate(request):
    data = json.loads(request.body)

    result = calculate_mortgage(
        amount=float(data["amount"]),
        down=float(data["down"]),
        rate=float(data["rate"]),
        years=int(data["term"]),
        pay_type=data["type"],
    )

    return JsonResponse(result)