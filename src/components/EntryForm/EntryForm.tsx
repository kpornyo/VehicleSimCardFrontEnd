import React, { FC, useEffect, useState } from "react";
import {
  GetvehicleSimcardAssignment,
  mobileNumber,
  simVendor,
  tracker,
  vecRgn,
  vehicleSimcardAssignment,
} from "../../variableTypes";
// import { vecRgnData } from "../../Data/vecSimAssignData";
import { Download, X } from "lucide-react";
import { RefreshCw } from "lucide-react";
// import { CreateVecSimAssignmentRequest } from "../../api/vecSimAssignmentRequestDTOs";

interface EntryProps {
  selected: GetvehicleSimcardAssignment | null;
  onSave: (data: vehicleSimcardAssignment) => void;
  onCancel: () => void;
  vecRgn: vecRgn[];
  simVendor: simVendor[];
  tracker: tracker[];
  mobileNumber: mobileNumber[];
  setModalMessage: (msg: string) => void;
  triggerSave: boolean;
  enabled: boolean;
  resetKey: number;
}

const EntryForm: FC<EntryProps> = ({
  selected,
  onCancel,
  onSave,
  vecRgn,
  setModalMessage,
  simVendor,
  tracker,
  triggerSave,
  mobileNumber,
  enabled,
  resetKey,
}) => {
  const [form, setForm] = useState<GetvehicleSimcardAssignment>({
    id: 0,
    assignedDate: "",
    endDate: "",
    simVendor: "",
    mobileNumber: "",
    remarks: "",
    trackerUrl: "",
    trackerVendor: "",
    isActive: false,
    vehicleRegNumber: "",
  });

  const [saveform, setSaveForm] = useState<vehicleSimcardAssignment>({
    id: 0,
    assignedDate: "",
    endDate: "",
    simVendorId: 0,
    mobileNumber: "",
    remarks: "",
    trackerUrlId: 0,
    trackerVendorId: 0,
    isActive: false,
    vehicleRegNumberId: 0,
  });

  // useEffect(() => {
  //   if (selected) setForm(selected);
  // }, [selected]);

  useEffect(() => {
    if (selected) {
      setForm({
        ...selected,
        assignedDate: toDateInputValue(selected.assignedDate),
        endDate: toDateInputValue(selected.endDate),
      });
    }
  }, [selected]);

  // useEffect(() => {
  //   setForm({
  //     id: 0,
  //     vehicleRegNumberId: null,
  //     mobileNumber: "",
  //     simVendorId: null,
  //     trackerVendorId: null,
  //     trackerUrlId: null,
  //     assignedDate: "",
  //     endDate: "",
  //     isActive: true,
  //     remarks: "",
  //   });
  // }, [resetKey]);

  const submit = () => {
    if (form.assignedDate === "") {
      setModalMessage("please date assigned required");
      return;
    } else if (form.endDate === "") {
      setModalMessage("please end date required");
      return;
    } else if (form.simVendor === "") {
      setModalMessage("Please select Sim Vendor");
      return;
    } else if (form.vehicleRegNumber === "") {
      setModalMessage("Please select Vehilce Registeration Number");
      return;
    } else if (form.mobileNumber === "") {
      setModalMessage("Please select Mobile number");
      return;
    } else if (form.trackerUrl === "") {
      setModalMessage("Please select the tracker url");
      return;
    } else if (form.trackerVendor === "") {
      setModalMessage("Please select the tracker vendor");
      return;
    }
    const payload = {
      ...saveform,
      assignedDate: form.assignedDate
        ? new Date(form.assignedDate).toISOString()
        : null,
      endDate: form.endDate ? new Date(form.endDate).toISOString() : null,
    };
    console.log("tet", payload);
    onSave(payload);
    // setForm({
    //   id: 0,
    //   assignedDate: "",
    //   endDate: "",
    //   simVendorId: 0,
    //   mobileNumber: "",
    //   remarks: "",
    //   trackerUrlId: 0,
    //   trackerVendorId: 0,
    //   isActive: false,
    //   vehicleRegNumberId: 0,
    // });

    setModalMessage("");
  };
  const toDateInputValue = (dateStr: string | null): string => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toISOString().split("T")[0];
  };
  // const mapToApiPayload = (
  //   form: vehicleSimcardAssignment
  // ): CreateVecSimAssignmentRequest => ({
  //   vsaVehicleRegisterationNumberIdfk: form.vehicleRegNumber,
  //   vsaSimvendorIdfk: form.simVendor,
  //   vsaMobileNumber: form.mobileNumber,
  //   vsaTrackerVendorIdfk: form.trackerVendor,
  //   vsaTrackerUrlIdfk: form.trackerUrl,
  //   vsaStartDate: form.assignedDate
  //     ? new Date(form.assignedDate).toISOString()
  //     : null,
  //   vsaEndDate: form.endDate ? new Date(form.endDate).toISOString() : null,
  //   vsaActive: form.isActive,
  //   vsaRemarks: form.remarks || null,
  // });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : [
              "vehicleRegNumber",
              "simVendor",
              "trackerVendor",
              "trackerUrl",
            ].includes(name)
          ? value === ""
            ? null
            : Number(value)
          : value,
    }));

    // setForm({ ...form, [e.target.name]: e.target.value });

    //     const handleonchange=(e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
    // setformdata( prev=>({...prev,[e.target.name]:e.target.value,}))

    // else{
    //   setForm({...form, [name]:value})
    // }
  };
  return (
    <div className="flex gap-y-3 flex-col justify-centre">
      <div className="bg-slate-100 w-full h-[270px] p-1 flex flex-row gap-x-2">
        <div className="flex w-[410px] flex-col gap-x-1 py-0.5 ">
          <div className="flex flex-row gap-x-1 justify-evenly">
            <div className="flex flex-col gap-y-2">
              <div className="flex justify-end">
                <label htmlFor="" className="">
                  Assign Date:
                </label>
              </div>
              <div className="flex justify-end">
                <label htmlFor="">End Date:</label>
              </div>
              <div className="flex justify-end">
                <label htmlFor="">Vehicle Registeration No:</label>
              </div>
              <div className="flex justify-end">
                <label htmlFor="">Sim Vendor:</label>
              </div>
              <div className="flex justify-end">
                <label htmlFor="">Mobile Nos:</label>
              </div>
              <div className="flex justify-end">
                <label htmlFor="">Tracker Vendor:</label>
              </div>
              <div className="flex justify-end">
                <label htmlFor="">Tracker Url:</label>
              </div>
            </div>
            <div className="flex flex-col gap-y-2">
              <div className="flex flex-row gap-x-0.5 ">
                <input
                  type="date"
                  name="assignedDate"
                  onChange={handleChange}
                  value={form.assignedDate ?? ""}
                  disabled={!enabled}
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  }`}
                />
              </div>
              <div className="flex flex-row gap-x-1">
                <input
                  name="endDate"
                  type="date"
                  onChange={handleChange}
                  value={form.endDate ?? ""}
                  disabled={!enabled}
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  }`}
                />
              </div>
              <div className="flex flex-row gap-x-1 ">
                <select
                  name="vehicleRegNumber"
                  value={form.vehicleRegNumber ?? ""}
                  disabled={!enabled}
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  } text-xs text-center`}
                  onChange={handleChange}
                >
                  <option value=""></option>
                  {vecRgn.map((pt) => (
                    <option key={pt.id} value={pt.id}>
                      {pt.vehicleRegNumber}
                    </option>
                  ))}
                </select>
                <button className="flex w-[20px] border-2 rounded-lg justify-center items-center hover:bg-slate-200 active:scale-95">
                  <RefreshCw size={16} className="text-blue-400" />
                </button>
              </div>
              <div className="flex flex-row gap-x-1 ">
                <select
                  name="simVendor"
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  } text-xs text-center`}
                  onChange={handleChange}
                  value={form.simVendor ?? ""}
                  disabled={!enabled}
                >
                  <option value=""></option>
                  {simVendor.map((pt) => (
                    <option key={pt.id} value={pt.id}>
                      {pt.vendorName}
                    </option>
                  ))}
                </select>
                <button className="flex w-[20px] border-2 rounded-lg justify-center items-center hover:bg-slate-200 active:scale-95">
                  <RefreshCw size={16} className="text-blue-400" />
                </button>
              </div>
              <div className="flex flex-row gap-x-1 ">
                {/* <select
                  name="mobileNumber"
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  } text-xs text-center`}
                  onChange={handleChange}
                  value={form.mobileNumber}
                  disabled={!enabled}
                >
                  <option value=""></option>
                  {mobileNumber.map((pt) => (
                    <option key={pt.id} value={pt.mobileNumber}>
                      {pt.mobileNumber}
                    </option>
                  ))}
                </select> */}
                <input
                  name="mobileNumber"
                  type="text"
                  onChange={handleChange}
                  value={form.mobileNumber}
                  disabled={!enabled}
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  }`}
                />
                <button className="flex w-[20px] border-2 rounded-lg justify-center items-center hover:bg-slate-200 active:scale-95">
                  <RefreshCw size={16} className="text-blue-400" />
                </button>
              </div>
              <div className="flex flex-row gap-x-1 ">
                <select
                  name="trackerVendor"
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  } text-xs text-center`}
                  onChange={handleChange}
                  value={form.trackerVendor ?? ""}
                  disabled={!enabled}
                >
                  <option value=""></option>
                  {tracker.map((pt) => (
                    <option key={pt.id} value={pt.id}>
                      {pt.trackerVendor}
                    </option>
                  ))}
                </select>
                <button className="flex w-[20px] border-2 rounded-lg justify-center items-center hover:bg-slate-200 active:scale-95">
                  <RefreshCw size={16} className="text-blue-400" />
                </button>
              </div>
              <div className="flex flex-row gap-x-1 ">
                <select
                  name="trackerUrl"
                  className={`flex justify-end border-2 border-gray-400 rounded-lg p-1 h-[25px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[200px] ${
                    !enabled ? "bg-gray-100 cursor-not-allowed" : ""
                  } text-xs text-center`}
                  onChange={handleChange}
                  value={form.trackerUrl ?? ""}
                  disabled={!enabled}
                >
                  <option value=""></option>
                  {tracker.map((pt) => (
                    <option key={pt.id} value={pt.id}>
                      {pt.trackerUrl}
                    </option>
                  ))}
                </select>
                <button className="flex w-[20px] border-2 rounded-lg justify-center items-center hover:bg-slate-200 active:scale-95">
                  <RefreshCw size={16} className="text-blue-400" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-row gap-x-1 justify-end p-1">
            <label htmlFor="" className="">
              Active?:
            </label>
            <input
              type="checkbox"
              className="border border-black rounded-lg  w-[20px] hover:bg-slate-200 active:scale-95 mr-8"
              onChange={(e) =>
                setForm((prev) => ({ ...form, isActive: e.target.checked }))
              }
              checked={form.isActive}
              disabled={!enabled}
            ></input>
            <button
              onClick={submit}
              className={`flex flex-row  justify-center items-center border border-gray-400 rounded-lg shadow-lg w-[80px] hover:bg-slate-200 active:scale-95 ${
                !enabled ? "bg-gray-100 cursor-not-allowed" : ""
              }`}
              disabled={!enabled}
            >
              <Download size={16} />
              {selected ? "Update" : "Save"}
            </button>
            <button
              onClick={onCancel}
              className={`flex flex-row justify-center items-center border border-gray-400 rounded-lg shadow-lg w-[80px] hover:bg-slate-200 active:scale-95 ${
                !enabled ? "bg-gray-100 cursor-not-allowed" : ""
              }`}
              disabled={!enabled}
            >
              <X size={16} className="text-red-500" />
              Cancel
            </button>
          </div>
        </div>
        <div className=" flex flex-row gap-x-1 py-0.5">
          <div className="flex flex-row gap-x-1 justify-end ">
            <label htmlFor="">Remarks:</label>
          </div>
          <div className="flex flex-row gap-x-1 w-full">
            <textarea
              name="remarks"
              onChange={handleChange}
              disabled={!enabled}
              value={form.remarks}
              className={`border-2 border-gray-400 rounded-lg p-1 h-[255px] focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-[1080px] ${
                !enabled ? "bg-gray-100 cursor-not-allowed" : ""
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntryForm;
