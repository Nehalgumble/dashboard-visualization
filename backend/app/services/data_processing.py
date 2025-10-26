import pandas as pd
from typing import Dict, List, Any, Optional
import json
from sqlalchemy.orm import Session
from ..models.dataset import Dataset, DataRow

class DataProcessingService:
    @staticmethod
    def process_uploaded_file(file_path: str, file_extension: str) -> pd.DataFrame:
        """Read and process uploaded file"""
        if file_extension in ['.xlsx', '.xls']:
            df = pd.read_excel(file_path)
        elif file_extension == '.csv':
            df = pd.read_csv(file_path)
        else:
            raise ValueError(f"Unsupported file format: {file_extension}")
        
        # Clean column names
        df.columns = df.columns.str.strip()
        
        # Handle missing values
        df = df.fillna('')
        
        return df
    
    @staticmethod
    def get_columns_info(df: pd.DataFrame) -> Dict[str, Any]:
        """Extract column information"""
        columns_info = {}
        for col in df.columns:
            dtype = str(df[col].dtype)
            columns_info[col] = {
                'type': dtype,
                'nullable': df[col].isnull().any(),
                'unique_values': int(df[col].nunique()) if df[col].nunique() < 100 else None
            }
        return columns_info
    
    @staticmethod
    def save_data_to_db(db: Session, dataset_id: int, df: pd.DataFrame):
        """Save DataFrame rows to database"""
        for _, row in df.iterrows():
            row_dict = row.to_dict()
            # Convert numpy types to Python types
            row_dict = {k: (v.item() if hasattr(v, 'item') else v) for k, v in row_dict.items()}
            
            data_row = DataRow(
                dataset_id=dataset_id,
                row_data=row_dict
            )
            db.add(data_row)
        db.commit()
    
    @staticmethod
    def filter_and_sort_data(
        db: Session,
        dataset_id: int,
        page: int = 1,
        page_size: int = 50,
        sort_by: Optional[str] = None,
        sort_order: str = "asc",
        search: Optional[str] = None,
        filters: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """Filter, sort, and paginate data"""
        query = db.query(DataRow).filter(DataRow.dataset_id == dataset_id)
        
        # Get all rows for processing
        all_rows = query.all()
        data = [row.row_data for row in all_rows]
        
        # Apply search
        if search and data:
            filtered_data = []
            for row in data:
                if any(search.lower() in str(v).lower() for v in row.values()):
                    filtered_data.append(row)
            data = filtered_data
        
        # Apply filters
        if filters and data:
            for key, value in filters.items():
                if value is not None and value != '':
                    data = [row for row in data if str(row.get(key, '')).lower() == str(value).lower()]
        
        # Sort data
        if sort_by and data:
            reverse = sort_order.lower() == 'desc'
            data = sorted(data, key=lambda x: x.get(sort_by, ''), reverse=reverse)
        
        # Pagination
        total = len(data)
        start = (page - 1) * page_size
        end = start + page_size
        paginated_data = data[start:end]
        
        return {
            'data': paginated_data,
            'total': total,
            'page': page,
            'page_size': page_size,
            'total_pages': (total + page_size - 1) // page_size
        }
    
    @staticmethod
    def generate_chart_data(
        db: Session,
        dataset_id: int,
        chart_type: str,
        x_column: Optional[str] = None,
        y_column: Optional[str] = None,
        aggregation: str = "count",
        filters: Optional[Dict[str, Any]] = None
    ) -> List[Dict[str, Any]]:
        """Generate aggregated data for charts"""
        query = db.query(DataRow).filter(DataRow.dataset_id == dataset_id)
        all_rows = query.all()
        data = [row.row_data for row in all_rows]
        
        # Apply filters
        if filters:
            for key, value in filters.items():
                if value is not None and value != '':
                    data = [row for row in data if str(row.get(key, '')).lower() == str(value).lower()]
        
        if not data:
            return []
        
        df = pd.DataFrame(data)
        
        if chart_type == 'pie':
            # For pie charts, count occurrences of x_column
            counts = df[x_column].value_counts().to_dict()
            return [{'name': str(k), 'value': int(v)} for k, v in counts.items()]
        
        elif chart_type in ['bar', 'line']:
            if aggregation == 'count':
                grouped = df.groupby(x_column).size().reset_index(name='value')
            else:
                # For sum, avg, etc., we need y_column
                if y_column:
                    if aggregation == 'sum':
                        grouped = df.groupby(x_column)[y_column].sum().reset_index(name='value')
                    elif aggregation == 'avg':
                        grouped = df.groupby(x_column)[y_column].mean().reset_index(name='value')
                    elif aggregation == 'min':
                        grouped = df.groupby(x_column)[y_column].min().reset_index(name='value')
                    elif aggregation == 'max':
                        grouped = df.groupby(x_column)[y_column].max().reset_index(name='value')
                else:
                    grouped = df.groupby(x_column).size().reset_index(name='value')
            
            return grouped.rename(columns={x_column: 'name'}).to_dict('records')
        
        return []