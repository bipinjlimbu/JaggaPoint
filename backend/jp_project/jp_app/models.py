from django.contrib.auth.models import AbstractUser
from django.db import models
from django.core.validators import MinValueValidator

class User(AbstractUser):
    phone = models.CharField(max_length=20, blank=True)
    profile_picture = models.ImageField(upload_to="profile_pictures/", blank=True, null=True)
    is_verified = models.BooleanField(default=False)
    hashed_otp = models.CharField(max_length=128, blank=True, null=True)
    otp_expires_at = models.DateTimeField(blank=True, null=True)
    reset_hash = models.CharField(max_length=128, blank=True, null=True)
    reset_expires_at = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return self.username
    
class EmailVerification(models.Model):
    email = models.EmailField(unique=True)
    hashed_otp = models.CharField(max_length=128)
    expires_at = models.DateTimeField()
    is_used = models.BooleanField(default=False)

    def __str__(self):
        return f"Email Verification for {self.email}"

class Property(models.Model):
    class AreaUnit(models.TextChoices):
        AANA = "AANA", "Aana"
        PAISA = "PAISA", "Paisa"
        DAAM = "DAAM", "Daam"
        ROPANI = "ROPANI", "Ropani"
        DHUR = "DHUR", "Dhur"
        KATTHA = "KATTHA", "Kattha"
        BIGHA = "BIGHA", "Bigha"
        SQFT = "SQFT", "Square Feet"
        SQM = "SQM", "Square Meter"

    class ApprovalStatus(models.TextChoices):
        PENDING = "PENDING", "Pending Approval"
        APPROVED = "APPROVED", "Approved"
        REJECTED = "REJECTED", "Rejected"

    class ListingStatus(models.TextChoices):
        AVAILABLE = "AVAILABLE", "Available"
        SOLD = "SOLD", "Sold"
        INACTIVE = "INACTIVE", "Inactive"

    seller = models.ForeignKey(User, on_delete=models.PROTECT, related_name="properties")
    title = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=15, decimal_places=2, validators=[MinValueValidator(0)])
    area = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    area_unit = models.CharField(max_length=10, choices=AreaUnit.choices)
    province = models.CharField(max_length=100)
    district = models.CharField(max_length=100)
    municipality = models.CharField(max_length=150)
    ward_number = models.PositiveSmallIntegerField()
    locality = models.CharField(max_length=150)
    latitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    longitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    kitta_number = models.CharField(max_length=100, blank=True)
    bedrooms = models.PositiveSmallIntegerField(null=True, blank=True)
    bathrooms = models.PositiveSmallIntegerField(null=True, blank=True)
    road_access = models.BooleanField(default=False)
    approval_status = models.CharField(max_length=20, choices=ApprovalStatus.choices, default=ApprovalStatus.PENDING)
    listing_status = models.CharField(max_length=20, choices=ListingStatus.choices, default=ListingStatus.AVAILABLE)
    reviewed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="properties_reviewed")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class PropertyImage(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to="property_images/")
    is_primary = models.BooleanField(default=False)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.property.title} - Image {self.id}"

class Favorite(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="favorites")
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name="favorites")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "property"],
                name="unique_user_favorite_property"
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.property.title}"

class Inquiry(models.Model):
    class Status(models.TextChoices):
        NEW = "NEW", "New"
        CONTACTED = "CONTACTED", "Contacted"
        CLOSED = "CLOSED", "Closed"

    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name="inquiries")
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name="inquiries")
    message = models.TextField()
    contact_phone = models.CharField(max_length=20, blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.buyer.username} - {self.property.title}"

class PropertyReport(models.Model):
    class ReportReason(models.TextChoices):
        SCAM = "SCAM", "Suspicious or Scam Listing"
        INCORRECT_INFO = "INCORRECT_INFO", "Incorrect Information"
        DUPLICATE = "DUPLICATE", "Duplicate Listing"
        INAPPROPRIATE = "INAPPROPRIATE", "Inappropriate Content"
        OTHER = "OTHER", "Other"

    class Status(models.TextChoices):
        PENDING = "PENDING", "Pending"
        REVIEWED = "REVIEWED", "Reviewed"
        DISMISSED = "DISMISSED", "Dismissed"

    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name="reports")
    reported_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name="property_reports")
    reason = models.CharField(max_length=30, choices=ReportReason.choices)
    description = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    reviewed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="property_reports_reviewed")
    created_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["property", "reported_by"],
                name="unique_property_report_per_user"
            )
        ]

    def __str__(self):
        return f"{self.reported_by.username} - {self.property.title} - {self.reason}"