from fastapi import APIRouter, Depends, Response
from sqlalchemy.ext.asyncio import AsyncSession

from src.config.db_connect import get_db
from src.middlewares.auth_middleware import get_current_user
from src.routes.schemas import IssueCreateRequest, IssueUpdateRequest

from src.controllers.issue.create_issue_controller import create_issue_controller
from src.controllers.issue.get_issues_controller import get_issues_controller
from src.controllers.issue.get_one_issue_controller import get_one_issue_controller
from src.controllers.issue.update_issue_controller import update_issue_controller
from src.controllers.issue.delete_issue_controller import delete_issue_controller

issue_router = APIRouter(
    prefix="/issues",
    tags=["Issues"]
)

# Create an issue
@issue_router.post("", response_model=dict)
async def create_issue(
    payload: IssueCreateRequest,
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return await create_issue_controller(
        payload, 
        response, 
        db, 
        current_user
    )


# Get all issues
@issue_router.get("", response_model=dict)
async def read_issues(
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return await get_issues_controller(
        response, 
        db, 
        current_user
    )


# Get an issue
@issue_router.get("/{issue_id}", response_model=dict)
async def read_issues(
    issue_id: int,
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return await get_one_issue_controller(
        issue_id=issue_id, 
        response=response, 
        db=db, 
        current_user=current_user
    )


# Update an issue
@issue_router.put("/{issue_id}", response_model=dict)
async def update_issue(
    issue_id: int,
    payload: IssueUpdateRequest,
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return await update_issue_controller(
        issue_id, 
        payload, 
        response, 
        db, 
        current_user
    )


# Delete an issue
@issue_router.delete("/{issue_id}", response_model=dict)
async def delete_issue(
    issue_id: int,
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return await delete_issue_controller(
        issue_id, 
        response, 
        db, 
        current_user
    )
