from sqlalchemy import Column, Integer, String, DateTime, Enum, func, ForeignKey
from sqlalchemy.orm import relationship
from src.config.db_connect import Base
import enum


# Define enums for status and priority
class IssueStatus(str, enum.Enum):
    open = "open"
    in_progress = "in-progress"
    closed = "closed"


class IssuePriority(str, enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"


class Issue(Base):
    __tablename__ = "issues"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)

    status = Column(Enum(IssueStatus), default=IssueStatus.open, nullable=False)
    priority = Column(Enum(IssuePriority), default=IssuePriority.medium, nullable=False)
    assignee = Column(String, nullable=True)  # Could be username or email

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    reporter_id = Column(Integer, ForeignKey("users.id"))
    reporter = relationship("User", back_populates="issues")
