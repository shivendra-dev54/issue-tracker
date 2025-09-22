from fastapi import Response, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from src.config.db_connect import get_db
from src.db.schemas.issue_schema import Issue
from src.routes.schemas import IssueCreateRequest
from src.utils.ApiResponse import APIResponse
from src.middlewares.auth_middleware import get_current_user

async def create_issue_controller(
    payload: IssueCreateRequest,
    response: Response,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    issue = Issue(
        title=payload.title,
        description=payload.description,
        status=payload.status,
        priority=payload.priority,
        assignee=payload.assignee,
        reporter_id=current_user.id
    )
    db.add(issue)
    await db.commit()
    await db.refresh(issue)

    return APIResponse.success_response(
        message="Issue created successfully",
        data=IssueCreateRequest.model_validate(issue, from_attributes=True).model_dump()
    ).model_dump()
