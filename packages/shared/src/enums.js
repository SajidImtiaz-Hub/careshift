"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftUrgency = exports.CareSettingType = exports.PaymentStatus = exports.NotificationType = exports.ComplianceDocStatus = exports.ComplianceDocType = exports.ApplicationStatus = exports.ShiftStatus = exports.VerificationStatus = exports.UserRole = void 0;
var UserRole;
(function (UserRole) {
    UserRole["CARER"] = "CARER";
    UserRole["PROVIDER"] = "PROVIDER";
    UserRole["ADMIN"] = "ADMIN";
})(UserRole || (exports.UserRole = UserRole = {}));
var VerificationStatus;
(function (VerificationStatus) {
    VerificationStatus["PENDING"] = "PENDING";
    VerificationStatus["VERIFIED"] = "VERIFIED";
    VerificationStatus["REJECTED"] = "REJECTED";
})(VerificationStatus || (exports.VerificationStatus = VerificationStatus = {}));
var ShiftStatus;
(function (ShiftStatus) {
    ShiftStatus["DRAFT"] = "DRAFT";
    ShiftStatus["OPEN"] = "OPEN";
    ShiftStatus["IN_REVIEW"] = "IN_REVIEW";
    ShiftStatus["CONFIRMED"] = "CONFIRMED";
    ShiftStatus["COMPLETED"] = "COMPLETED";
    ShiftStatus["CANCELLED"] = "CANCELLED";
})(ShiftStatus || (exports.ShiftStatus = ShiftStatus = {}));
var ApplicationStatus;
(function (ApplicationStatus) {
    ApplicationStatus["APPLIED"] = "APPLIED";
    ApplicationStatus["SHORTLISTED"] = "SHORTLISTED";
    ApplicationStatus["ACCEPTED"] = "ACCEPTED";
    ApplicationStatus["REJECTED"] = "REJECTED";
    ApplicationStatus["WITHDRAWN"] = "WITHDRAWN";
})(ApplicationStatus || (exports.ApplicationStatus = ApplicationStatus = {}));
var ComplianceDocType;
(function (ComplianceDocType) {
    ComplianceDocType["DBS"] = "DBS";
    ComplianceDocType["RIGHT_TO_WORK"] = "RIGHT_TO_WORK";
    ComplianceDocType["TRAINING"] = "TRAINING";
    ComplianceDocType["ID"] = "ID";
    ComplianceDocType["OTHER"] = "OTHER";
})(ComplianceDocType || (exports.ComplianceDocType = ComplianceDocType = {}));
var ComplianceDocStatus;
(function (ComplianceDocStatus) {
    ComplianceDocStatus["PENDING"] = "PENDING";
    ComplianceDocStatus["APPROVED"] = "APPROVED";
    ComplianceDocStatus["REJECTED"] = "REJECTED";
})(ComplianceDocStatus || (exports.ComplianceDocStatus = ComplianceDocStatus = {}));
var NotificationType;
(function (NotificationType) {
    NotificationType["SHIFT_APPLICATION"] = "SHIFT_APPLICATION";
    NotificationType["APPLICATION_STATUS"] = "APPLICATION_STATUS";
    NotificationType["BOOKING_CONFIRMED"] = "BOOKING_CONFIRMED";
    NotificationType["SHIFT_STATUS"] = "SHIFT_STATUS";
    NotificationType["VERIFICATION"] = "VERIFICATION";
    NotificationType["SYSTEM"] = "SYSTEM";
})(NotificationType || (exports.NotificationType = NotificationType = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "PENDING";
    PaymentStatus["READY"] = "READY";
    PaymentStatus["PROCESSING"] = "PROCESSING";
    PaymentStatus["PAID"] = "PAID";
    PaymentStatus["FAILED"] = "FAILED";
    PaymentStatus["REFUNDED"] = "REFUNDED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var CareSettingType;
(function (CareSettingType) {
    CareSettingType["CARE_HOME"] = "CARE_HOME";
    CareSettingType["DOMICILIARY"] = "DOMICILIARY";
    CareSettingType["HOSPITAL"] = "HOSPITAL";
    CareSettingType["OTHER"] = "OTHER";
})(CareSettingType || (exports.CareSettingType = CareSettingType = {}));
var ShiftUrgency;
(function (ShiftUrgency) {
    ShiftUrgency["PLANNED"] = "PLANNED";
    ShiftUrgency["URGENT"] = "URGENT";
    ShiftUrgency["SAME_DAY"] = "SAME_DAY";
})(ShiftUrgency || (exports.ShiftUrgency = ShiftUrgency = {}));
//# sourceMappingURL=enums.js.map