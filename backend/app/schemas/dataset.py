from pydantic import BaseModel
from datetime import datetime
from typing import List, Dict, Any, Optional

class DatasetCreate(BaseModel):
    name: str

class DatasetResponse(BaseModel):
    id: int
    name: str
    filename: str
    columns_info: Dict[str, Any]
    row_count: int
    created_at: datetime
    owner_id: int
    
    class Config:
        from_attributes = True

class DataQueryParams(BaseModel):
    page: int = 1
    page_size: int = 50
    sort_by: Optional[str] = None
    sort_order: str = "asc"
    search: Optional[str] = None
    filters: Optional[Dict[str, Any]] = None

class DataResponse(BaseModel):
    data: List[Dict[str, Any]]
    total: int
    page: int
    page_size: int
    total_pages: int

class ChartDataRequest(BaseModel):
    chart_type: str  # bar, line, pie, etc.
    x_column: Optional[str] = None
    y_column: Optional[str] = None
    aggregation: Optional[str] = "count"  # count, sum, avg, min, max
    filters: Optional[Dict[str, Any]] = None