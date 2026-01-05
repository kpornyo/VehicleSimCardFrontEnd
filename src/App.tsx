import { mapFromApi } from "api/mapper/vecSimAssignmentMapper";
import {
  createAssigneVehicle,
  getAssignedVehicles,
  updateAssignedVehicle,
} from "api/vecSimAssignmentService";
import RwquiredAuth from "components/auth/RwquiredAuth";
import Layout from "components/Loayout/Layout";
import ModalMessage from "Global/ModalMessage";
import Admin from "Pages/admin/Admin";
import Editor from "Pages/editor/Editor";
import LandingPage from "Pages/landing/LandingPage";
import LinkPage from "Pages/linkPage/LinkPage";
import Login from "Pages/login/Login";
import MainPage from "Pages/mainPage/MainPage";
import Missing from "Pages/missing/Missing";
import Register from "Pages/register/Register";
import UnAuthorized from "Pages/unAuthorized/UnAuthorized";
import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import {
  GetvehicleSimcardAssignment,
  vehicleSimcardAssignment,
} from "variableTypes";
const App = () => {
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
      const created = mapFromApi(create);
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

  // useEffect(() => {
  //   if (trigerSave) {
  //     setTrigerSave(false);
  //   }
  // }, [trigerSave]);

  // useEffect(() => {
  //   getAssignedVehicles().then(setVecSimAssignment);
  // }, []);
  // useEffect(() => {
  //   loadFromApi();
  //   console.log(loadFromApi, "first load");
  // }, []);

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

  // const handleSampleData = async () => {
  //   // setVecSimAssignment(sampleData);
  //   //await loadFromApi;
  //   const fetchData = async () => {
  //     try {
  //       const data = await getAssignedVehicles();
  //       setVecSimAssignment(data);
  //       console.log(data, "Data loaded");
  //       console.log(filterVecSimAssignment, "Data set");
  //     } catch (error) {
  //       console.error("Failed to load data", error);
  //     }
  //   };
  //   fetchData();
  //   setSelected(null);
  //   setLastSaved(null);
  // };

  return (
    <Routes>
      {/* public routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="linkpage" element={<LinkPage />} />
        <Route path="unauthorized" element={<UnAuthorized />} />

        {/* private routes or protected routes */}
        <Route element={<RwquiredAuth />}>
          <Route path="/mainpage" element={<MainPage />} />
        </Route>
        <Route element={<RwquiredAuth allowRoles={["admin"]} />}>
          <Route path="/admin" element={<Admin />} />
        </Route>
        <Route element={<RwquiredAuth allowRoles={["editor"]} />}>
          <Route path="/editor" element={<Editor />} />
        </Route>

        {/* catch all route */}
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  );
};

export default App;
