from fastapi import Response, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from src.config.db_connect import get_db
from src.db.schemas.issue_schema import Issue
from src.utils.ApiResponse import APIResponse
from src.middlewares.auth_middleware import get_current_user


async def get_one_issue_controller(
    issue_id: int,
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Fetch only the issue with the given ID
    result = await db.execute(select(Issue).where(Issue.id == issue_id))
    issue = result.scalars().first()

    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")

    # Optional: Only allow reporter to see their own issues
    # if issue.reporter_id != current_user.id:
    #     raise HTTPException(status_code=403, detail="Not authorized to view this issue")

    # Prepare the response data
    data = {
        "id": issue.id,
        "title": issue.title,
        "description": issue.description,
        "status": issue.status,
        "priority": issue.priority,
        "assignee": issue.assignee,
        "created_at": issue.created_at,
        "updated_at": issue.updated_at,
        "reporter_id": issue.reporter_id
    }

    return APIResponse.success_response(
        message="Issue fetched successfully",
        data=data
    ).model_dump()
