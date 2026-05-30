export declare enum UserRole {
    CARER = "CARER",
    PROVIDER = "PROVIDER",
    ADMIN = "ADMIN"
}
export declare enum VerificationStatus {
    PENDING = "PENDING",
    VERIFIED = "VERIFIED",
    REJECTED = "REJECTED"
}
export declare enum ShiftStatus {
    DRAFT = "DRAFT",
    OPEN = "OPEN",
    IN_REVIEW = "IN_REVIEW",
    CONFIRMED = "CONFIRMED",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}
export declare enum ApplicationStatus {
    APPLIED = "APPLIED",
    SHORTLISTED = "SHORTLISTED",
    ACCEPTED = "ACCEPTED",
    REJECTED = "REJECTED",
    WITHDRAWN = "WITHDRAWN"
}
export declare enum ComplianceDocType {
    DBS = "DBS",
    RIGHT_TO_WORK = "RIGHT_TO_WORK",
    TRAINING = "TRAINING",
    ID = "ID",
    OTHER = "OTHER"
}
export declare enum ComplianceDocStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED"
}
export declare enum NotificationType {
    SHIFT_APPLICATION = "SHIFT_APPLICATION",
    APPLICATION_STATUS = "APPLICATION_STATUS",
    BOOKING_CONFIRMED = "BOOKING_CONFIRMED",
    SHIFT_STATUS = "SHIFT_STATUS",
    VERIFICATION = "VERIFICATION",
    SYSTEM = "SYSTEM"
}
export declare enum PaymentStatus {
    PENDING = "PENDING",
    READY = "READY",
    PROCESSING = "PROCESSING",
    PAID = "PAID",
    FAILED = "FAILED",
    REFUNDED = "REFUNDED"
}
export declare enum CareSettingType {
    CARE_HOME = "CARE_HOME",
    DOMICILIARY = "DOMICILIARY",
    HOSPITAL = "HOSPITAL",
    OTHER = "OTHER"
}
export declare enum ShiftUrgency {
    PLANNED = "PLANNED",
    URGENT = "URGENT",
    SAME_DAY = "SAME_DAY"
}
