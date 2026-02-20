import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'X-API-Key': API_KEY,
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.error || 
                    error.response?.data?.detail || 
                    error.message || 
                    'An unexpected error occurred';
    throw new Error(message);
  }
);

export async function processBill(file) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/process-bill', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function processBillBase64(base64String, source = 'upload') {
  const response = await api.post('/process-bill-base64', {
    image_base64: base64String,
    source,
  });
  return response.data;
}

export async function getAllBills() {
  const response = await api.get('/bills');
  return response.data.bills;
}

export async function getSummary() {
  const response = await api.get('/bills/summary');
  return response.data;
}

export async function getDueSoon(days = 7) {
  const response = await api.get(`/bills/due-soon?days=${days}`);
  return response.data.bills;
}

export async function getAnomalies() {
  const response = await api.get('/bills/anomalies');
  return response.data.bills;
}

export async function updateBillStatus(billId, status) {
  const response = await api.patch('/bills/status', {
    bill_id: billId,
    status,
  });
  return response.data;
}

export async function createManualBill(billData) {
  const response = await api.post('/bills/create', billData);
  return response.data;
}

export async function updateBill(billId, updates) {
  const response = await api.put('/bills/update', {
    bill_id: billId,
    updates,
  });
  return response.data;
}

export async function deleteBill(billId) {
  const response = await api.delete(`/bills/${billId}`);
  return response.data;
}

export async function chatWithBills(message, history = []) {
  const response = await api.post('/chat', {
    message,
    history,
  });
  return response.data.reply;
}

export async function checkHealth() {
  try {
    const response = await axios.get(`${API_URL}/health`);
    return response.data.status === 'ok';
  } catch (error) {
    return false;
  }
}
