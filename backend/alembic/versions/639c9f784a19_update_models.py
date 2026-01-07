"""update models

Revision ID: 639c9f784a19
Revises: 56e3229a45b9
Create Date: 2026-01-06 14:07:30.517157
"""

from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "639c9f784a19"
down_revision: Union[str, Sequence[str], None] = "56e3229a45b9"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""

    # examinations
    op.create_table(
        "examinations",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=False),
        sa.Column("storage_path", sa.String(), nullable=False),
        sa.Column("memo", sa.String(), nullable=True),
        sa.Column("check_date", sa.Date(), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.ForeignKeyConstraint(
            ["user_id"], ["users.id"], ondelete="CASCADE"
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        op.f("ix_examinations_id"), "examinations", ["id"], unique=False
    )
    op.create_index(
        op.f("ix_examinations_user_id"),
        "examinations",
        ["user_id"],
        unique=False,
    )

    # family_members
    op.create_table(
        "family_members",
        sa.Column("id", sa.BigInteger(), nullable=False),
        sa.Column("owner_user_id", sa.Integer(), nullable=False),
        sa.Column("name", sa.String(), nullable=False),
        sa.Column("relation_type", sa.String(), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=True,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=True,
        ),
        sa.ForeignKeyConstraint(
            ["owner_user_id"], ["users.id"]
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        op.f("ix_family_members_id"),
        "family_members",
        ["id"],
        unique=False,
    )

    # subscriptions
    op.create_table(
        "subscriptions",
        sa.Column("id", sa.BigInteger(), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=False),
        sa.Column("stripe_subscription_id", sa.String(), nullable=True),
        sa.Column(
            "status",
            sa.Enum(
                "ACTIVE",
                "CANCELED",
                "INCOMPLETE",
                "PAST_DUE",
                "UNPAID",
                name="subscriptionstatus",
            ),
            nullable=False,
        ),
        sa.Column(
            "current_period_end",
            sa.DateTime(timezone=True),
            nullable=True,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=True,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=True,
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"]),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        op.f("ix_subscriptions_id"),
        "subscriptions",
        ["id"],
        unique=False,
    )

    # users
    op.add_column(
        "users",
        sa.Column("stripe_customer_id", sa.String(), nullable=True),
    )


def downgrade() -> None:
    """Downgrade schema."""

    op.drop_column("users", "stripe_customer_id")

    op.drop_index(
        op.f("ix_subscriptions_id"), table_name="subscriptions"
    )
    op.drop_table("subscriptions")

    op.drop_index(
        op.f("ix_family_members_id"), table_name="family_members"
    )
    op.drop_table("family_members")

    op.drop_index(
        op.f("ix_examinations_user_id"), table_name="examinations"
    )
    op.drop_index(
        op.f("ix_examinations_id"), table_name="examinations"
    )
    op.drop_table("examinations")