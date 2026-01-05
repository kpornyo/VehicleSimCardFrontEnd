import React, { FC } from "react";
import {
  GetvehicleSimcardAssignment,
  mobileNumber,
  simVendor,
  tracker,
  vecRgn,
  vehicleSimcardAssignment,
} from "../../variableTypes";
import { Ellipsis, Grid } from "lucide-react";

interface TableProps {
  data: GetvehicleSimcardAssignment[];
  vecRgn: vecRgn[];
  simVemdor: simVendor[];
  tracker: tracker[];
  mobilenumber: mobileNumber[];
  onSearch: (value: string) => void;
  onSelect: (vecAssign: GetvehicleSimcardAssignment) => void;
  lastSaved: number | null;
  onSwitch: () => void;
}
const GridTable: FC<TableProps> = ({
  vecRgn,
  simVemdor,
  data,
  tracker,
  mobilenumber,
  onSearch,
  onSelect,
  lastSaved,
  onSwitch,
}) => {
  // const getVecRgn = (id: number) =>
  //   vecRgn.find((rgn) => rgn.id === id)?.vehicleRegNumber || "unknown";
  // const getSimVd = (id: number) =>
  //   simVemdor.find((svd) => svd.id === id)?.vendorName || "unknown";
  // const getTrackerVnd = (id: number) =>
  //   tracker.find((trk) => trk.id === id)?.trackerVendor || "unknown";
  // const getTrackerUrl = (id: number) =>
  //   tracker.find((trurl) => trurl.id === id)?.trackerUrl || "unknown";
  // const getMobileNum = (id: number) =>
  //   mobilenumber.find((mbl) => mbl.id === id)?.mobileNumber || "unknown";

  return (
    <div className="">
      <div
        className={`flex h-[5px] bg-gray-400 px-2 py-2 gap-y-2 justify-center mt-1`}
        onClick={onSwitch}
      >
        <button className="flex justify-center items-center">
          <Ellipsis />
        </button>
      </div>
      <div className="px-1 bg-slate-100 border border-black w-full h-full mt-1 mr-2 ">
        <div className="flex justify-end py-2 mr-2">
          <input
            type="text"
            className="border border-gray-400 rounded-lg shadow-lg w-[200px] px-2"
            placeholder="Search...."
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        <div className="max-h-[490px] overflow-y-auto">
          <table className="w-full  border border-collapse px-2 h-full">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border border-black w-[80px]">ID</th>
                <th className="p-2 border border-black w-[80px]">
                  VEH. REG NO
                </th>
                <th className="p-2 border border-black w-[150px]">MOB. NO</th>
                <th className="p-2 border border-black w-[100px]">
                  SIM VENDOR
                </th>
                <th className="p-2 border border-black w-[150px]">
                  TRACKER VENDOR
                </th>
                <th className="p-2 border border-black w-[200px]">
                  TRACKER URL
                </th>
                <th className="p-2 border border-black w-[120px] ">
                  START DATE
                </th>
                <th className="p-2 border border-black w-[120px]">END DATE</th>
                <th className="p-2 border border-black w-[50px]">ACTIVE</th>
                <th className="p-2 border border-black w-[400px]">Remarks</th>
              </tr>
            </thead>
            <tbody className="max-h-[400px] overflow-y-auto">
              {data.length === 0 && (
                <tr>
                  <td colSpan={9} className="text-center p-4 text-gray-500">
                    No records found
                  </td>
                </tr>
              )}
              {data.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onSelect(row)}
                  className={`cursor-pointer ${
                    lastSaved === row.id ? "bg-blue-100" : "hover:bg-blue-200"
                  } `}
                >
                  <td className="p-2 border border-black text-center">
                    {row.id}
                  </td>
                  <td className="p-2 border border-black text-center">
                    {row.vehicleRegNumber}
                  </td>
                  <td className="p-2 border border-black text-center ">
                    {row.mobileNumber}
                  </td>
                  <td className="p-2 border border-black text-center ">
                    {row.simVendor}
                  </td>
                  <td className="p-2 border border-black text-center">
                    {row.trackerVendor}
                  </td>
                  <td className="p-2 border border-black  text-startih">
                    {row.trackerUrl}
                  </td>
                  <td className="p-2 border border-black  text-center">
                    {row.assignedDate}
                  </td>
                  <td className="p-2 border border-black  text-center">
                    {row.endDate}
                  </td>
                  <td className="p-2 border border-black  text-center">
                    <input type="checkbox" checked={row.isActive} />
                  </td>
                  <td className="p-2 border border-black  text-start">
                    {row.remarks}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GridTable;
