from fastapi import APIRouter
from service import get_totalSales
router = APIRouter();


@router.get('/total_sales')
def total_sales():
    result = get_totalSales()
    return result;