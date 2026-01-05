import React, { FC } from "react";
import { GetvehicleSimcardAssignment, vecRgn, vehicleSimcardAssignment } from "../../variableTypes";
import {
  ArrowRightLeft,
  Binoculars,
  Plus,
  RefreshCcw,
  SquarePen,
} from "lucide-react";
// import { vecRgnData } from "../../Data/vecSimAssignData";

interface NavProps {
  onSave: () => void;
  onCancel: () => void;
  onSearch: (value: string) => void;
  selected?: GetvehicleSimcardAssignment | null;
  vecRgn: vecRgn[];
  onSwitch: () => void;
  showForm: boolean;
  disableEdit: boolean;
  onNew: () => void;
  onEdit: () => void;
  onLoadSampleData:() => void
}

const Navbar: FC<NavProps> = ({
  onSave,
  onCancel,
  onSearch,
  selected,
  vecRgn,
  onSwitch,
  showForm,
  onEdit,
  onNew,
  disableEdit,
  onLoadSampleData

   
}) => {

  //  const [vecSimAssignment, setVecSimAssignment] = React.useState<
  //     vehicleSimcardAssignment[]
  //   >([]);

    // const [search, setSearch] = useState<string>("");
    


    //  const filterVecSimAssign = vecSimAssignment.filter(
      
    //     (assignment) =>
    //       assignment.vehicleRegNumber.toString().includes(search) ||
    //       assignment.simVendor.toString().includes(search)
    //   );

    // const filterVecSimAssignment = (assigned: vehicleSimcardAssignment)=>{
    //   if(assigned.vehicleRegNumber === "vehicleRegNumber" ){
    //      vecSimAssignment.filter(      
    //     (assignment) =>
    //       assignment.vehicleRegNumber.toString().includes(search)
    //   );
    //   }
    // }
  return (
    <div>
      <div className="bg-slate-100 flex  flex-row w-full gap-x-2 h-[40px]  items-center">
        <span className="flex justify-start px-2 gap-x-2 w-full">
          <div className="">
            <button
              onClick={onNew}
              className="border border-gray-400 rounded-lg  w-[80px] flex flex-row justify-center items-center gap-x-1 hover:bg-slate-200 active:scale-95"
            >
              <Plus size={16} className="text-green-400"/>
              New
            </button>
          </div>
          <div className="">
            <button
              onClick={onEdit}
              className="border border-gray-400 rounded-lg  w-[80px] flex flex-row justify-center items-center gap-x-1 hover:bg-slate-200 active:scale-95"
            >
              <SquarePen size={16} className="text-blue-300"/>
              {selected ? "Edit" : "Edit"}
            </button>
          </div>
          <div className="">
            <button
              onClick={onSwitch}
              className="border border-gray-400 rounded-lg w-[80px] flex flex-row justify-center items-center gap-x-1 hover:bg-slate-200 active:scale-95"
            >
              <ArrowRightLeft size={16} className="text-blue-400"/>
              {showForm ? "Switch" : "Switch"}
            </button>
          </div>
          <div className="">
            <label className=" w-[120px] flex flex-row justify-center items-center gap-x-0.5">
              Search Criteria
            </label>
          </div>
          <div className="">
            <select
              name="vehicleRegNumberId"
              className="border border-gray-400 rounded-lg  w-[80px] flex flex-row justify-center items-center gap-x-0.5"
            >
              <option value="vehicleRegNumber">Reg No</option>
              <option value="">Mob.No</option>
              {/* {vecRgn.map((rgn) => (
                <option value={rgn.vehicleRegNumber}>{rgn.vehicleRegNumber}</option>
              ))} */}
            </select>
          </div>
          <div className="flex gap-x-2 ml-2">
            <label htmlFor="">Search Text</label>
            <input
              type="text"
              onChange={(e) => onSearch(e.target.value)}
              className="border border-gray-400 rounded-lg  w-[400px] px-2"
              placeholder=""
            />
          </div>
          <div>
            <input type="checkbox"  className="border  rounded-lg  mt-0.5 w-[20px] h-[20px] flex flex-row justify-center items-center gap-x-1 hover:bg-slate-200 active:scale-95"/>
          </div>
          <div>
            <button className="border border-gray-400 rounded-lg w-[25px] h-[25px] flex flex-row justify-center items-center gap-x-1 hover:bg-slate-200 active:scale-95" >
              <Binoculars size={16} onClick={onLoadSampleData} className="text-blue-600"/>
            </button>
          </div>
          <div>
            <button className="border border-gray-400 rounded-lg shadow-lg w-[25px] h-[25px] flex flex-row justify-center items-center gap-x-1 hover:bg-slate-200 active:scale-95"
            onClick={()=> window.location.reload()}>
              <RefreshCcw size={16} className="text-blue-300"/>
            </button>
          </div>
        </span>
      </div>
      <div className="flex justify-start text-xl  bg-blue-200">
        <h1 className="flex ml-2 justify-center font-semibold">Vehicle Sim Card Assignment Details</h1>
      </div>
    </div>
  );
};

export default Navbar;
