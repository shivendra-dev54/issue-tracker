from fastapi import Depends, Response
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from src.config.db_connect import get_db
from src.db.schemas.user_schema import User
from src.utils.ApiResponse import APIResponse
from src.middlewares.auth_middleware import get_current_user


async def get_all_users_controller(
    response: Response, 
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user)
):
    """
    Endpoint for fetching list of all users.
    """

    stmt = select(User)
    result = await db.execute(stmt)
    users = result.scalars()

    return APIResponse.success_response(
        message="Login successful",
        data=[{
            "id": user.id, 
            "username": user.username, 
            "email": user.email
        } for user in users]
    ).model_dump()
