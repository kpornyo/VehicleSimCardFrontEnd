export interface vecRgn {
  id:number
  vehicleRegNumber: string;
}
export interface simVendor {
  id: number
  vendorName: string;
}
export interface mobileNumber {
  id:number
  mobileNumber: string;
}
export interface tracker {
  id: number
  trackerName: string;
  trackerModel: string;
  trackerUrl: string;
  trackerVendor : string;
}

export interface vehicleSimcardAssignment{
  id: number;
  vehicleRegNumberId: number | null;
  simVendorId: number | null;
  mobileNumber: string;
  trackerUrlId: number | null;
  trackerVendorId: number | null;
  isActive: boolean;
  assignedDate: string | null;
  endDate: string | null;
  remarks: string;
}

export interface GetvehicleSimcardAssignment{
  id: number;
  vehicleRegNumber: string | null;
  simVendor: string | null;
  mobileNumber: string;
  trackerUrl: string | null;
  trackerVendor: string | null;
  isActive: boolean;
  assignedDate: string | null;
  endDate: string | null;
  remarks: string;
}