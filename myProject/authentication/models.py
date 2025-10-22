from django.contrib.auth.models import AbstractUser
from django.db import models
from django.db.models.signals import pre_delete
from django.dispatch import receiver

class CustomUser(AbstractUser):
    is_verified = models.BooleanField(default=False)
    otp_code = models.CharField(max_length=6, blank=True, null=True)
    otp_created_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = 'authentication_customuser'
        permissions = [
            ("can_delete_user", "Can delete user"),
        ]

    def delete(self, *args, **kwargs):
        # Remove all related objects and permissions
        self.groups.clear()
        self.user_permissions.clear()
        # Delete any session data
        from django.contrib.sessions.models import Session
        Session.objects.filter(expire_date__gte=self.last_login).delete()
        super().delete(*args, **kwargs)

@receiver(pre_delete, sender=CustomUser)
def pre_delete_user(sender, instance, **kwargs):
    # Clear any additional relationships before deletion
    instance.groups.clear()
    instance.user_permissions.clear()
