from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from src.db.schemas.issue_schema import IssueStatus, IssuePriority


class SignInRequest(BaseModel):
    email: EmailStr
    password: str


class SignUpRequest(BaseModel):
    username:str
    email: EmailStr
    password: str



class IssueCreateRequest(BaseModel):
    title: str
    description: Optional[str] = None
    status: Optional[IssueStatus] = IssueStatus.open
    priority: Optional[IssuePriority] = IssuePriority.medium
    assignee: Optional[str] = None


class IssueUpdateRequest(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[IssueStatus] = None
    priority: Optional[IssuePriority] = None
    assignee: Optional[str] = None


class IssueResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    status: IssueStatus
    priority: IssuePriority
    assignee: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
