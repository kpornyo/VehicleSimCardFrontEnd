import { mobileNumber, simVendor, tracker, vecRgn } from "variableTypes";


export const vecRgnData: vecRgn[] = [
  { id:1, vehicleRegNumber: "GR-1234-20" },
  { id:2,vehicleRegNumber: "WR-1122-19" },
  {  id:3,vehicleRegNumber: "GHI-9012" },
  {  id:4,vehicleRegNumber: "JKL-3456" },
  { id:5,vehicleRegNumber: "AS-5678-21" },
  { id:6, vehicleRegNumber: "PQR-2345" },
  { id:7,vehicleRegNumber: "STU-6789" },
  {  id:8,vehicleRegNumber: "VWX-0123" },
  {  id:9,vehicleRegNumber: "YZA-4567" },
  { id:10,vehicleRegNumber: "BCD-8901" },
];

export const simVendorData: simVendor[] = [
  { id:1,vendorName: "MTN" },
  { id:2,vendorName: "VODAFONE" },
  { id:3,vendorName: "AirtelTigo" },
  {  id:4,vendorName: "TELECEL" },
  { id:5, vendorName: "STARLINK" },
  { id:6, vendorName: "Vendor F" },
  { id:7,vendorName: "Vendor G" },
  {  id:8,vendorName: "Vendor H" },
  {  id:9,vendorName: "Vendor I" },
  { id:10, vendorName: "Vendor J" },
];

export const mobileNumberData: mobileNumber[] = [
  {  id:1,mobileNumber: "0533183852" },
  {  id:2,mobileNumber: "0201146949" },
  { id:3, mobileNumber: "0257856455" },
  {  id:4,mobileNumber: "02466464546" },
  {  id:5,mobileNumber: "05345464546" },
  {  id:6,mobileNumber: "02452864546" },
];

export const trackerData: tracker[] = [
  {
    id:1,
    trackerName: "Tracker X",
    trackerModel: "Model X1",
    trackerUrl: "http://trackerx.com",
    trackerVendor: "FleetTrack",
  },
  {
    id:2,
    trackerName: "Tracker Y",
    trackerModel: "Model Y1",
    trackerUrl: "http://trackery.com",
    trackerVendor: "TrackPro",
  },
  {
    id:3,
    trackerName: "Tracker Z",
    trackerModel: "Model Z1",
    trackerUrl: "http://trackerz.com",
    trackerVendor: "Vendor C",
  },
  {
    id:4,
    trackerName: "Tracker W",
    trackerModel: "Model W1",
    trackerUrl: "http://trackerw.com",
    trackerVendor: "Vendor A",
  },
  {
    id:5,
    trackerName: "Tracker V",
    trackerModel: "Model V1",
    trackerUrl: "https://trackpro.io",
    trackerVendor: "Vendor B",
  },
  {
    id:6,
    trackerName: "Tracker U",
    trackerModel: "Model U1",
    trackerUrl: "http://trackeru.com",
    trackerVendor: "Vendor C",
  },
  {
    id:7,
    trackerName: "Tracker T",
    trackerModel: "Model T1",
    trackerUrl: "http://trackert.com",
    trackerVendor: "Vendor A",
  },
];

// export const sampleData: vehicleSimcardAssignment[] = [
//   {
//     id: 1,
//     assignedDate: "2024-01-10",
//     endDate: "2024-02-10",
//     vehicleRegNumber: "GR-1234-20",
//     simVendor: "MTN",
//     mobileNumber: "0241234567",
//     trackerVendor: "FleetTrack",
//     trackerUrl: "http://trackerx.com",
//     remarks: "Main fleet vehicle",
//     isActive: true,
//   },
//   {
//     id: 2,
//     assignedDate: "2024-02-15",
//     endDate: "2025-01-10",
//     vehicleRegNumber: "AS-5678-21",
//     simVendor: "VODAFONE",
//     mobileNumber: "0209876543",
//     trackerVendor: "TrackPro",
//     trackerUrl: "https://trackpro.io",
//     remarks: "Delivery vehicle",
//     isActive: true,
//   },
//   {
//     id: 3,
//     assignedDate: "2023-11-01",
//     endDate: "2024-01-01",
//     vehicleRegNumber: "WR-1122-19",
//     simVendor: "AirtelTigo",
//     mobileNumber: "0274455667",
//     trackerVendor: "FleetTrack",
//     trackerUrl: "https://fleettrack.com",
//     remarks: "Inactive assignment",
//     isActive: false,
//   },
// ];
