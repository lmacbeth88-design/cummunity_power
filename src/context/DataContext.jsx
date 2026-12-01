import { createContext, useContext, useState } from 'react';
import { mockClients as initialClients } from '../modules/clients/data/mockClients';
import { mockInstructors as initialInstructors } from '../modules/clients/data/mockInstructors';
import { mockClasses as initialClasses } from '../modules/schedule/data/mockClasses';
import { mockPayments as initialPayments } from '../modules/billing/data/mockPayments';
import {
  mockPlans as initialPlans,
  mockAssignedMemberships as initialMemberships,
} from '../modules/memberships/data/mockMemberships';

/**
 * Contexto global de datos con operaciones CRUD.
 * Reemplaza las importaciones directas de mocks para permitir edición en vivo.
 */
const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [clients, setClients] = useState(initialClients);
  const [instructors, setInstructors] = useState(initialInstructors);
  const [classes, setClasses] = useState(initialClasses);
  const [payments, setPayments] = useState(initialPayments);
  const [plans, setPlans] = useState(initialPlans);
  const [memberships, setMemberships] = useState(initialMemberships);

  // === CLIENTS CRUD ===
  const addClient = (client) => {
    const newClient = { ...client, id: Date.now() };
    setClients((prev) => [...prev, newClient]);
    return newClient;
  };

  const updateClient = (id, updates) => {
    setClients((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteClient = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  // === INSTRUCTORS CRUD ===
  const addInstructor = (instructor) => {
    const newInstructor = { ...instructor, id: Date.now() };
    setInstructors((prev) => [...prev, newInstructor]);
    return newInstructor;
  };

  const updateInstructor = (id, updates) => {
    setInstructors((prev) => prev.map((i) => (i.id === id ? { ...i, ...updates } : i)));
  };

  const deleteInstructor = (id) => {
    setInstructors((prev) => prev.filter((i) => i.id !== id));
  };

  // === CLASSES CRUD ===
  const addClass = (classItem) => {
    const newClass = { ...classItem, id: Date.now() };
    setClasses((prev) => [...prev, newClass]);
    return newClass;
  };

  const updateClass = (id, updates) => {
    setClasses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteClass = (id) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
  };

  // === PAYMENTS CRUD ===
  const addPayment = (payment) => {
    const newPayment = { ...payment, id: Date.now() };
    setPayments((prev) => [...prev, newPayment]);
    return newPayment;
  };

  const updatePayment = (id, updates) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deletePayment = (id) => {
    setPayments((prev) => prev.filter((p) => p.id !== id));
  };

  // === PLANS CRUD ===
  const addPlan = (plan) => {
    const newPlan = { ...plan, id: `plan-${Date.now()}` };
    setPlans((prev) => [...prev, newPlan]);
    return newPlan;
  };

  const updatePlan = (id, updates) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deletePlan = (id) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
  };

  // === MEMBERSHIPS CRUD ===
  const addMembership = (membership) => {
    const newMem = { ...membership, id: `mem-${Date.now()}` };
    setMemberships((prev) => [...prev, newMem]);
    return newMem;
  };

  const updateMembership = (id, updates) => {
    setMemberships((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
  };

  const deleteMembership = (id) => {
    setMemberships((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        // Data
        clients,
        instructors,
        classes,
        payments,
        plans,
        setPlans,
        memberships,
        // Client CRUD
        addClient,
        updateClient,
        deleteClient,
        // Instructor CRUD
        addInstructor,
        updateInstructor,
        deleteInstructor,
        // Class CRUD
        addClass,
        updateClass,
        deleteClass,
        // Payment CRUD
        addPayment,
        updatePayment,
        deletePayment,
        // Plan CRUD
        addPlan,
        updatePlan,
        deletePlan,
        // Membership CRUD
        addMembership,
        updateMembership,
        deleteMembership,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData debe usarse dentro de un DataProvider');
  }
  return context;
}
