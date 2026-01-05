import { vehicleSimcardAssignment } from "../variableTypes";
import axiosInstance from "./axioInstance";
import { mapToApiPayload } from "./mapper/vecSimAssignmentMapper";

export const getAssignedVehicles = async () => {
  const res = await axiosInstance.get<vehicleSimcardAssignment[]>(
    "https://localhost:7135/api/VehicleSimAssignments/view"
  );
  return res.data;
};

export const createAssigneVehicle = async (data: vehicleSimcardAssignment) => {
  try {
    const payload = mapToApiPayload(data);
    console.log("apiTest", payload);
    const res = await axiosInstance.post(
      "https://localhost:7135/api/TblVehicleSimCardAssignments",
      payload
    );
    console.log("results", res);
    return res.data;
  } catch (err: any) {
    console.error("API ERROR:", err.response?.data);
    throw err;
  }
};

export const updateAssignedVehicle = async (data: vehicleSimcardAssignment) => {
  const payload = mapToApiPayload(data);
  console.log("apiTest", payload);
  const res = await axiosInstance.put(
    `https://localhost:7135/api/TblVehicleSimCardAssignments/${data.id}`,
    payload
  );
  return res.data;
};

export const delAssignedVehicle = async (id: number) => {
  await axiosInstance.delete(
    `https://localhost:7135/api/TblVehicleSimCardAssignments/${id}`
  );
};
