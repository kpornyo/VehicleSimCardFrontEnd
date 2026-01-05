export interface CreateVecSimAssignmentRequest {
  vsaVehicleRegisterationNumberIdfk: number | null;
  vsaSimvendorIdfk: number | null;
  vsaMobileNumber: string | null;
  vsaTrackerVendorIdfk: number | null;
  vsaTrackerUrlIdfk: number | null;
  vsaStartDate: string | null;
  vsaEndDate: string | null;
  vsaActive: boolean;
  vsaRemarks: string | null;
}
