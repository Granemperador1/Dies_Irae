import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  COLORS,
  FONTS,
  SHADOWS,
  BORDER_RADIUS,
} from "../theme/branding/branding";
import api from "../utils/axiosConfig";
import FileUpload from "../components/FileUpload";

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [professors, setProfessors] = useState([]);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [allCourses, setAllCourses] = useState([]);
  const [loadingAllCourses, setLoadingAllCourses] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
    fetchProfessors();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter && { estado: statusFilter }),
      });

      const response = await api.get(`/cursos?${params}`);
      const paginated = response.data.data;
      if (!paginated || !Array.isArray(paginated.data)) {
        setCourses([]);
        setTotalPages(1);
        return;
      }
      setCourses(paginated.data);
      setTotalPages(paginated.last_page);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setCourses([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfessors = async () => {
    try {
      const response = await api.get("/usuarios?role=profesor");
      setProfessors(response.data.data);
    } catch (error) {
      console.error("Error fetching professors:", error);
    }
  };

  const fetchAllCourses = async () => {
    try {
      setLoadingAllCourses(true);
      let allCursos = [];
      let page = 1;
      let hasMorePages = true;
      
      while (hasMorePages) {
        const response = await api.get(`/cursos?page=${page}&per_page=50`);
        const paginated = response.data.data;
        
        if (paginated && Array.isArray(paginated.data)) {
          allCursos = [...allCursos, ...paginated.data];
          
          if (page >= paginated.last_page) {
            hasMorePages = false;
          } else {
            page++;
          }
        } else {
          hasMorePages = false;
        }
      }
      
      setAllCourses(allCursos);
      console.log("Total de cursos obtenidos:", allCursos.length);
    } catch (error) {
      console.error("Error fetching all courses:", error);
      setAllCourses(courses);
    } finally {
      setLoadingAllCourses(false);
    }
  };

  const handleCreateCourse = async (courseData) => {
    try {
      await api.post("/cursos", courseData);
      setShowModal(false);
      fetchCourses();
    } catch (error) {
      console.error("Error creating course:", error);
    }
  };

  const handleUpdateCourse = async (id, courseData) => {
    try {
      await api.put(`/cursos/${id}`, courseData);
      setShowModal(false);
      setEditingCourse(null);
      fetchCourses();
    } catch (error) {
      console.error("Error updating course:", error);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este curso?")) {
      try {
        await api.delete(`/cursos/${id}`);
        fetchCourses();
      } catch (error) {
        console.error("Error deleting course:", error);
      }
    }
  };

  function getStatusDisplayName(status) {
    if (status === 'activo') return 'Activo';
    if (status === 'inactivo') return 'Inactivo';
    if (status === 'borrador') return 'Borrador';
    return status;
  }

  function getStatusColor(status) {
    if (status === 'activo') return COLORS.success;
    if (status === 'inactivo') return COLORS.error;
    if (status === 'borrador') return COLORS.warning;
    return COLORS.textSecondary;
  }

  function getLevelDisplayName(level) {
    if (level === 'principiante') return 'Principiante';
    if (level === 'intermedio') return 'Intermedio';
    if (level === 'avanzado') return 'Avanzado';
    return level;
  }

  return (
    <div
      style={{
        padding: "30px",
        background: COLORS.background,
        minHeight: "calc(100vh - 70px)",
        fontFamily: FONTS.main,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1>Gestión de Cursos</h1>
        <p>Administra todos los cursos de la plataforma</p>
        <button onClick={() => setShowModal(true)}>
            + Nuevo Curso
          </button>
      </div>
    </div>
  );
};

export default AdminCourses;
