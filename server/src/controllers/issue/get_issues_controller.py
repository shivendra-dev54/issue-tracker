from fastapi import Response, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from src.config.db_connect import get_db
from src.db.schemas.issue_schema import Issue
from src.utils.ApiResponse import APIResponse
from src.middlewares.auth_middleware import get_current_user

async def get_issues_controller(
    response: Response, 
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    result = await db.execute(select(Issue))
    issues = result.scalars().all()

    return APIResponse.success_response(
        message="Issues fetched successfully",
        data=[{
            "id": i.id,
            "title": i.title,
            "status": i.status,
            "reporter_id": i.reporter_id
        } for i in issues]
    ).model_dump()
