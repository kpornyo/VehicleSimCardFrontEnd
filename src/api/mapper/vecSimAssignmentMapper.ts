import {
  GetvehicleSimcardAssignment,
  vehicleSimcardAssignment,
} from "../../variableTypes";
import { CreateVecSimAssignmentRequest } from "../vecSimAssignmentRequestDTOs";

export const mapToApiPayload = (
  form: vehicleSimcardAssignment
): CreateVecSimAssignmentRequest => ({
  vsaVehicleRegisterationNumberIdfk: form.vehicleRegNumberId,
  vsaSimvendorIdfk: form.simVendorId,
  vsaMobileNumber: form.mobileNumber,
  vsaTrackerVendorIdfk: form.trackerVendorId,
  vsaTrackerUrlIdfk: form.trackerUrlId,
  vsaStartDate: form.assignedDate
    ? new Date(form.assignedDate).toISOString()
    : null,
  vsaEndDate: form.endDate ? new Date(form.endDate).toISOString() : null,
  vsaActive: form.isActive,
  vsaRemarks: form.remarks || null,
});

export const mapFromApi = (api: any): GetvehicleSimcardAssignment => ({
  id: api.vsaIDpk,
  vehicleRegNumber: api.vrnName,
  mobileNumber: api.vsaMobileNumber,
  simVendor: api.svdName,
  trackerVendor: api.trkVendor,
  trackerUrl: api.trkUrl,
  assignedDate: api.vsaStartDate,
  endDate: api.vsaEndDate,
  isActive: api.vsaActive,
  remarks: api.vsaRemarks ?? "",
});
