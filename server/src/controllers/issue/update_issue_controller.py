from fastapi import Response, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from src.config.db_connect import get_db
from src.db.schemas.issue_schema import Issue
from src.routes.schemas import IssueUpdateRequest
from src.utils.ApiResponse import APIResponse
from src.middlewares.auth_middleware import get_current_user

async def update_issue_controller(
    issue_id: int,
    payload: IssueUpdateRequest,
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    result = await db.execute(select(Issue).where(Issue.id == issue_id))
    issue = result.scalars().first()

    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")

    # Update fields only if provided
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(issue, field, value)

    await db.commit()
    await db.refresh(issue)

    return APIResponse.success_response(
        message="Issue updated successfully",
        data={
            "id": issue.id,
            "title": issue.title,
            "description": issue.description,
            "status": issue.status,
            "priority": issue.priority,
            "assignee": issue.assignee,
            "updated_at": issue.updated_at
        }
    ).model_dump()
