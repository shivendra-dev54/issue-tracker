from fastapi import Response, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from src.config.db_connect import get_db
from src.db.schemas.issue_schema import Issue
from src.utils.ApiResponse import APIResponse
from src.middlewares.auth_middleware import get_current_user

async def delete_issue_controller(
    issue_id: int, 
    response: Response, 
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    result = await db.execute(select(Issue).where(Issue.id == issue_id))
    issue = result.scalars().first()

    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")

    await db.delete(issue)
    await db.commit()

    return APIResponse.success_response(
        message="Issue deleted successfully"
    ).model_dump()
