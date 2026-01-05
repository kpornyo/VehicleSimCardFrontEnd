import { mapFromApi } from "api/mapper/vecSimAssignmentMapper";
import {
  createAssigneVehicle,
  getAssignedVehicles,
  updateAssignedVehicle,
} from "api/vecSimAssignmentService";
import EntryForm from "components/EntryForm/EntryForm";
import Navbar from "components/Navbar/Navbar";
import GridTable from "components/Table/GridTable";
import {
  mobileNumberData,
  simVendorData,
  trackerData,
  vecRgnData,
} from "Data/vecSimAssignData";
import { Table } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  GetvehicleSimcardAssignment,
  vehicleSimcardAssignment,
} from "variableTypes";

const VehicleSimCardAssignment = () => {
  const [vecSimAssignment, setVecSimAssignment] = React.useState<
    vehicleSimcardAssignment[]
  >([]);
  const [getVecSimAssignment, setGetVecSimAssignment] = useState<
    GetvehicleSimcardAssignment[]
  >([]);
  const [selected, setSelected] = useState<GetvehicleSimcardAssignment | null>(
    null
  );
  const [saveSelected, setSaveSelected] =
    useState<vehicleSimcardAssignment | null>(null);
  const [lastsaved, setLastSaved] = useState<number | null>(null);
  const [search, setSearch] = useState<string>("");
  const [modalMessag, setModalMessage] = useState("");
  const [trigerSave, setTrigerSave] = useState(false);
  const [showForm, setShowForm] = useState(true);
  const [formEnabled, setFormEnabled] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  // const [searchCriteria, setSearchCriteria] = useState("Reg No");

  const addVecSimAssignment = async (
    newAssignment: vehicleSimcardAssignment
  ) => {
    if (newAssignment.id === 0) {
      const create = await createAssigneVehicle(newAssignment);
      const created = create;
      setGetVecSimAssignment((prev) => [...prev, created]);
      // setVecSimAssignment([...vecSimAssignment, created]);
      setLastSaved(created.id);
      console.log(created, "Data load");
    } else {
      const update = await updateAssignedVehicle(newAssignment);
      const updated = mapFromApi(update);
      setGetVecSimAssignment((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      setVecSimAssignment(
        vecSimAssignment.map((p) => (p.id === update.id ? update : p))
      );
      setLastSaved(update.id);
    }
    setSelected(null);
    setFormEnabled(false);
    setTimeout(() => setLastSaved(null), 200);
  };

  const filterVecSimAssignment = getVecSimAssignment.filter((assignment) => {
    if (!search.trim()) return true;
    return (
      assignment.vehicleRegNumber?.toString().includes(search) ||
      assignment.simVendor?.toString().includes(search)
    );
  });

  const loadFromApi = async () => {
    try {
      const data = await getAssignedVehicles();
      const mapredData = data.map(mapFromApi);
      setGetVecSimAssignment(mapredData);
      console.log(mapredData, "Data loaded2");
      setSelected(null);
      setLastSaved(null);
    } catch (error) {
      console.error("Failed to load data", error);
    }
  };

  const handleCancel = () => {
    setSelected(null);
    setFormEnabled(false);
  };

  const handleSwitch = () => {
    setShowForm((prev) => !prev);
  };
  // const handleSearch = (criteria: string, text: string) => {
  //   setSearchCriteria(criteria);
  //   setSearch(text);
  // };

  const handleNew = () => {
    setFormEnabled(true);
    setResetKey((prev) => prev + 1);
    setSelected(null);
  };

  const handleEdit = () => {
    if (!selected) return;
    if (!formEnabled) {
      setFormEnabled(true);
    }
  };

  useEffect(() => {
    if (trigerSave) {
      setTrigerSave(false);
    }
  }, [trigerSave]);

  useEffect(() => {
    getAssignedVehicles().then(setVecSimAssignment);
  }, []);
  useEffect(() => {
    loadFromApi();
    console.log(loadFromApi, "first load");
  }, []);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const data = await getAssignedVehicles();
  //       setVecSimAssignment(data);
  //       console.log(data, "Data loaded");
  //     } catch (error) {
  //       console.error("Failed to load data", error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  const handleSampleData = async () => {
    // setVecSimAssignment(sampleData);
    //await loadFromApi;
    const fetchData = async () => {
      try {
        const data = await getAssignedVehicles();
        setVecSimAssignment(data);
        console.log(data, "Data loaded");
        console.log(filterVecSimAssignment, "Data set");
      } catch (error) {
        console.error("Failed to load data", error);
      }
    };
    fetchData();
    setSelected(null);
    setLastSaved(null);
  };
  return (
    <div className="h-screen overflow-hidden bg-slate-100">
      <Navbar
        onSave={() => {
          setTrigerSave(true);
        }}
        onCancel={handleCancel}
        onSearch={(text) => {
          setSearch(text);
        }}
        selected={selected}
        vecRgn={vecRgnData}
        onSwitch={handleSwitch}
        showForm={showForm}
        onEdit={handleEdit}
        disableEdit={!selected}
        onNew={handleNew}
        onLoadSampleData={handleSampleData}
      />
      {showForm && (
        <EntryForm
          selected={selected}
          onSave={addVecSimAssignment}
          onCancel={handleCancel}
          setModalMessage={setModalMessage}
          triggerSave={trigerSave}
          vecRgn={vecRgnData}
          simVendor={simVendorData}
          tracker={trackerData}
          mobileNumber={mobileNumberData}
          enabled={formEnabled}
          resetKey={resetKey}
        />
      )}
      <GridTable
        vecRgn={vecRgnData}
        simVemdor={simVendorData}
        tracker={trackerData}
        mobilenumber={mobileNumberData}
        data={filterVecSimAssignment}
        onSelect={(p) => {
          setSelected(p);
          setFormEnabled(false);
        }}
        lastSaved={lastsaved}
        onSearch={(text) => setSearch(text)}
        onSwitch={handleSwitch}
      />
    </div>
  );
};

export default VehicleSimCardAssignment;
