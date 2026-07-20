from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

app = FastAPI(
    title="منظومة إنجاز API",
    description="واجهة برمجية لإدارة وتسوية طلبات الوكلاء المالية",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class Agent(BaseModel):
    id: int
    name: str
    phone: str
    created_at: datetime

class Order(BaseModel):
    order_id: str
    agent_id: int
    customer_name: str
    customer_phone: str
    city: str
    address: str
    status: str
    total_amount: float
    delivery_fee: float
    net_amount: float
    order_date: datetime
    uuid: str
    is_deleted: bool = False
    is_edited: bool = False
    original_amount: Optional[float] = None

class Stats(BaseModel):
    total_orders: int
    delivered_orders: int
    partial_orders: int
    total_revenue: float
    total_delivery_fees: float
    net_due: float

# In-memory storage (replace with database in production)
agents_db: List[Agent] = []
orders_db: List[Order] = []

@app.get("/")
async def root():
    return {
        "message": "مرحباً بكم في منظومة إنجاز API",
        "version": "1.0.0",
        "endpoints": ["/api/agents", "/api/orders", "/api/stats"]
    }

@app.get("/api/agents", response_model=List[Agent])
async def get_agents():
    """Get all agents"""
    return agents_db

@app.post("/api/agents", response_model=Agent)
async def create_agent(agent: Agent):
    """Create a new agent"""
    agents_db.append(agent)
    return agent

@app.get("/api/orders", response_model=List[Order])
async def get_orders(status: Optional[str] = None):
    """Get all orders, optionally filtered by status"""
    if status:
        return [o for o in orders_db if o.status == status and not o.is_deleted]
    return [o for o in orders_db if not o.is_deleted]

@app.put("/api/orders/{order_id}", response_model=Order)
async def update_order(order_id: str, order_update: dict):
    """Update an order's net amount (with edit lock)"""
    for i, order in enumerate(orders_db):
        if order.order_id == order_id:
            updated_data = order.model_dump()
            updated_data.update(order_update)
            
            # If net_amount is being updated, set edit lock
            if "net_amount" in order_update:
                updated_data["is_edited"] = True
                updated_data["original_amount"] = order.total_amount
            
            orders_db[i] = Order(**updated_data)
            return orders_db[i]
    
    raise HTTPException(status_code=404, detail="Order not found")

@app.delete("/api/orders/{order_id}")
async def soft_delete_order(order_id: str):
    """Soft delete an order"""
    for i, order in enumerate(orders_db):
        if order.order_id == order_id:
            orders_db[i].is_deleted = True
            return {"message": "Order soft deleted successfully"}
    
    raise HTTPException(status_code=404, detail="Order not found")

@app.get("/api/stats", response_model=Stats)
async def get_stats():
    """Calculate financial statistics based on corrected formulas"""
    active_orders = [o for o in orders_db if not o.is_deleted]
    delivered = [o for o in active_orders if o.status == "واصل"]
    partial = [o for o in active_orders if o.status == "جزئي"]
    
    # Total received = net_amount + delivery_fee (for delivered and partial only)
    total_received = sum(o.net_amount + o.delivery_fee for o in delivered + partial)
    
    # Total delivery fees for all orders
    total_fees = sum(o.delivery_fee for o in active_orders)
    
    # Net due = total received - total fees
    net_due = total_received - total_fees
    
    return Stats(
        total_orders=len(active_orders),
        delivered_orders=len(delivered),
        partial_orders=len(partial),
        total_revenue=total_received,
        total_delivery_fees=total_fees,
        net_due=net_due
    )

@app.get("/api/sync")
async def sync_from_megarecon():
    """
    Trigger incremental sync from Megarecon ERP
    Stage 1: Quick status update for existing orders
    Stage 2: Fetch details for new orders only
    """
    # This would integrate with the scraper engine in production
    return {
        "message": "Sync initiated",
        "stages": {
            "stage1": "Quick status update completed",
            "stage2": "New order details fetched"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
