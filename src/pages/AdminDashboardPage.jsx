import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  TextField,
  Typography
} from '@mui/material';
import PageLoader from '../components/common/PageLoader';
import { useAuth } from '../contexts/AuthContext';
import { appointmentsService } from '../services/appointmentsService';
import { locationsService } from '../services/locationsService';
import { paymentsService } from '../services/paymentsService';
import { productsService } from '../services/productsService';
import { serviceCatalogService } from '../services/serviceCatalogService';
import { usersService } from '../services/usersService';

const adminConfigs = {
  appointments: {
    title: 'Lich hen',
    columns: ['id', 'userId', 'locationId', 'date', 'time', 'status', 'totalPrice', 'paymentId'],
    emptyForm: {
      userId: '',
      locationId: '',
      date: '',
      time: '',
      status: 'pending',
      totalPrice: 0,
      paymentId: '',
      notes: '',
      homeService: false
    },
    fields: [
      { name: 'userId', label: 'Tai khoan', type: 'user-select' },
      { name: 'locationId', label: 'Chi nhanh', type: 'location-select' },
      { name: 'date', label: 'Ngay hen', type: 'date' },
      { name: 'time', label: 'Gio hen', type: 'text' },
      { name: 'status', label: 'Trang thai', type: 'select', options: ['pending', 'confirmed', 'completed', 'cancelled'] },
      { name: 'totalPrice', label: 'Tong tien', type: 'number' },
      { name: 'paymentId', label: 'Thanh toan', type: 'payment-select' },
      { name: 'homeService', label: 'Tai nha', type: 'boolean' },
      { name: 'notes', label: 'Ghi chu', type: 'textarea' }
    ]
  },
  users: {
    title: 'Tai khoan',
    columns: ['id', 'name', 'email', 'role', 'status', 'phone'],
    emptyForm: { name: '', email: '', password: '123456', role: 'user', status: 'active', phone: '' },
    fields: [
      { name: 'name', label: 'Ho va ten', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'password', label: 'Mat khau', type: 'text' },
      { name: 'role', label: 'Vai tro', type: 'select', options: ['admin', 'user'] },
      { name: 'status', label: 'Trang thai', type: 'select', options: ['active', 'inactive'] },
      { name: 'phone', label: 'So dien thoai', type: 'text' }
    ]
  },
  products: {
    title: 'San pham',
    columns: ['id', 'name', 'sku', 'price', 'stock', 'category', 'status'],
    emptyForm: {
      name: '',
      sku: '',
      price: 99000,
      stock: 0,
      category: '',
      status: 'draft',
      featured: false,
      image: '',
      description: ''
    },
    fields: [
      { name: 'name', label: 'Ten san pham', type: 'text' },
      { name: 'sku', label: 'SKU', type: 'text' },
      { name: 'price', label: 'Gia', type: 'number' },
      { name: 'stock', label: 'Ton kho', type: 'number' },
      { name: 'category', label: 'Danh muc', type: 'text' },
      { name: 'status', label: 'Trang thai', type: 'select', options: ['active', 'draft', 'inactive'] },
      { name: 'featured', label: 'Noi bat', type: 'boolean' },
      { name: 'image', label: 'Anh URL', type: 'text' },
      { name: 'description', label: 'Mo ta', type: 'textarea' }
    ]
  },
  locations: {
    title: 'Chi nhanh',
    columns: ['id', 'name', 'area', 'priceFrom', 'homeService'],
    emptyForm: {
      name: '',
      area: '',
      address: '',
      priceFrom: 150000,
      description: '',
      homeService: false,
      lat: 16.05,
      lng: 108.22
    },
    fields: [
      { name: 'name', label: 'Ten chi nhanh', type: 'text' },
      { name: 'area', label: 'Khu vuc', type: 'text' },
      { name: 'address', label: 'Dia chi', type: 'text' },
      { name: 'priceFrom', label: 'Gia tu', type: 'number' },
      { name: 'description', label: 'Mo ta', type: 'textarea' },
      { name: 'homeService', label: 'Tai nha', type: 'boolean' },
      { name: 'lat', label: 'Lat', type: 'number' },
      { name: 'lng', label: 'Lng', type: 'number' }
    ]
  },
  services: {
    title: 'Dich vu',
    columns: ['id', 'name', 'locationId', 'price', 'category'],
    emptyForm: {
      name: '',
      locationId: '',
      price: 150000,
      duration: '30 phut',
      category: 'Nail Care'
    },
    fields: [
      { name: 'name', label: 'Ten dich vu', type: 'text' },
      { name: 'locationId', label: 'Chi nhanh', type: 'location-select' },
      { name: 'price', label: 'Gia', type: 'number' },
      { name: 'duration', label: 'Thoi luong', type: 'text' },
      { name: 'category', label: 'Danh muc', type: 'text' }
    ]
  }
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10,11}$/;
const columnLabels = {
  id: 'ID',
  userId: 'Nguoi dat',
  locationId: 'Chi nhanh',
  date: 'Ngay hen',
  time: 'Khung gio',
  status: 'Trang thai',
  totalPrice: 'Tong tien',
  paymentId: 'Thanh toan',
  name: 'Ten',
  email: 'Email',
  role: 'Vai tro',
  phone: 'So dien thoai',
  sku: 'SKU',
  price: 'Gia',
  stock: 'Ton kho',
  category: 'Danh muc',
  area: 'Khu vuc',
  priceFrom: 'Gia tu',
  homeService: 'Tai nha'
};
const panelButtonSx = { textTransform: 'none', fontWeight: 700, borderRadius: 2 };
const panelPaperSx = {
  borderRadius: 2,
  border: '1px solid rgba(233, 30, 99, 0.08)',
  boxShadow: '0 22px 45px rgba(47, 28, 47, 0.08)'
};

const AdminDashboardPage = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState('appointments');
  const [data, setData] = useState({ appointments: [], users: [], payments: [], products: [], locations: [], services: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState(adminConfigs.users.emptyForm);

  const loadData = async () => {
    try {
      setLoading(true);
      const [appointments, users, payments, products, locations, services] = await Promise.all([
        appointmentsService.getAppointments({ _sort: 'createdAt', _order: 'desc' }),
        usersService.getUsers(),
        paymentsService.getPayments(),
        productsService.getProducts(),
        locationsService.getLocations(),
        serviceCatalogService.getServices()
      ]);

      setData({ appointments, users, payments, products, locations, services });
      setError('');
    } catch (loadError) {
      setError(loadError.message || 'Khong the tai du lieu quan tri.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    setEditingItem(null);
    setDialogOpen(false);
    setFormData(adminConfigs[tab].emptyForm);
  }, [tab]);

  const activeConfig = adminConfigs[tab];
  const activeRows = data[tab];

  const locationsMap = useMemo(
    () => Object.fromEntries(data.locations.map((location) => [location.id, location.name])),
    [data.locations]
  );
  const usersMap = useMemo(
    () => Object.fromEntries(data.users.map((item) => [item.id, `${item.name} (${item.email})`])),
    [data.users]
  );
  const paymentsMap = useMemo(
    () => Object.fromEntries(data.payments.map((item) => [item.id, item])),
    [data.payments]
  );

  const summaryCards = useMemo(
    () => [
      {
        label: 'Lich hen',
        value: data.appointments.length,
        caption: `${data.appointments.filter((item) => item.status === 'pending' || item.status === 'confirmed').length} dang xu ly`
      },
      { label: 'Tai khoan', value: data.users.length, caption: `${data.users.filter((item) => item.role === 'admin').length} admin` },
      { label: 'San pham', value: data.products.length, caption: `${data.products.filter((item) => item.status === 'active').length} dang mo ban` },
      { label: 'Chi nhanh', value: data.locations.length, caption: `${data.locations.filter((item) => item.homeService).length} ho tro tai nha` },
      { label: 'Dich vu', value: data.services.length, caption: `${new Set(data.services.map((item) => item.category)).size} danh muc` }
    ],
    [data.appointments, data.locations, data.products, data.services, data.users]
  );

  const canCreate = tab !== 'appointments';

  const openCreateDialog = () => {
    setEditingItem(null);
    setFormData(activeConfig.emptyForm);
    setDialogOpen(true);
  };

  const openEditDialog = (item) => {
    setEditingItem(item);
    setFormData({
      ...activeConfig.emptyForm,
      ...item
    });
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingItem(null);
    setFormData(activeConfig.emptyForm);
  };

  const updateField = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const validatePayload = () => {
    if (tab === 'users') {
      const normalizedEmail = formData.email.trim().toLowerCase();
      const normalizedPhone = formData.phone.trim();
      const duplicateUser = data.users.find(
        (item) => item.email.toLowerCase() === normalizedEmail && item.id !== editingItem?.id
      );

      if (!formData.name.trim()) return 'Ho va ten khong duoc de trong.';
      if (!emailRegex.test(normalizedEmail)) return 'Email tai khoan khong hop le.';
      if (!formData.password.trim()) return 'Mat khau khong duoc de trong.';
      if (!phoneRegex.test(normalizedPhone)) return 'So dien thoai phai co 10-11 chu so.';
      if (duplicateUser) return 'Email nay da ton tai trong he thong.';
      if (editingItem?.id === user?.id && formData.role !== 'admin') return 'Ban khong the tu ha quyen admin cua chinh minh.';
      if (editingItem?.id === user?.id && formData.status !== 'active') return 'Ban khong the tu khoa tai khoan dang dang nhap.';
    }

    if (tab === 'appointments') {
      if (!formData.userId) return 'Vui long chon tai khoan dat lich.';
      if (!formData.locationId) return 'Vui long chon chi nhanh.';
      if (!formData.date) return 'Vui long nhap ngay hen.';
      if (!formData.time.trim()) return 'Vui long nhap gio hen.';
      if (Number(formData.totalPrice) < 0) return 'Tong tien khong hop le.';
    }

    if (tab === 'products') {
      const duplicateSku = data.products.find(
        (item) => item.sku.trim().toLowerCase() === formData.sku.trim().toLowerCase() && item.id !== editingItem?.id
      );

      if (!formData.name.trim()) return 'Ten san pham khong duoc de trong.';
      if (!formData.sku.trim()) return 'SKU khong duoc de trong.';
      if (Number(formData.price) <= 0) return 'Gia san pham phai lon hon 0.';
      if (Number(formData.stock) < 0) return 'Ton kho khong duoc am.';
      if (!formData.category.trim()) return 'Danh muc san pham khong duoc de trong.';
      if (duplicateSku) return 'SKU nay da ton tai.';
    }

    if (tab === 'locations') {
      if (!formData.name.trim()) return 'Ten chi nhanh khong duoc de trong.';
      if (!formData.area.trim()) return 'Khu vuc khong duoc de trong.';
      if (!formData.address.trim()) return 'Dia chi khong duoc de trong.';
    }

    if (tab === 'services') {
      if (!formData.name.trim()) return 'Ten dich vu khong duoc de trong.';
      if (!formData.locationId) return 'Vui long chon chi nhanh.';
      if (Number(formData.price) <= 0) return 'Gia dich vu phai lon hon 0.';
    }

    return '';
  };

  const normalizePayload = () => {
    if (tab === 'appointments') {
      return {
        ...formData,
        userId: Number(formData.userId),
        locationId: Number(formData.locationId),
        totalPrice: Number(formData.totalPrice),
        paymentId: formData.paymentId ? Number(formData.paymentId) : null,
        homeService: formData.homeService === true || formData.homeService === 'true',
        notes: formData.notes?.trim() || ''
      };
    }

    if (tab === 'users') {
      return {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password.trim(),
        phone: formData.phone.trim(),
        role: formData.role,
        status: formData.status
      };
    }

    if (tab === 'products') {
      return {
        ...formData,
        name: formData.name.trim(),
        sku: formData.sku.trim().toUpperCase(),
        price: Number(formData.price),
        stock: Number(formData.stock),
        category: formData.category.trim(),
        status: formData.status,
        featured: formData.featured === true || formData.featured === 'true',
        image: formData.image.trim(),
        description: formData.description.trim()
      };
    }

    if (tab === 'locations') {
      return {
        ...formData,
        name: formData.name.trim(),
        area: formData.area.trim(),
        address: formData.address.trim(),
        description: formData.description.trim(),
        priceFrom: Number(formData.priceFrom),
        lat: Number(formData.lat),
        lng: Number(formData.lng),
        homeService: formData.homeService === true || formData.homeService === 'true'
      };
    }

    if (tab === 'services') {
      return {
        ...formData,
        name: formData.name.trim(),
        price: Number(formData.price),
        locationId: Number(formData.locationId),
        duration: formData.duration.trim(),
        category: formData.category.trim()
      };
    }

    return formData;
  };

  const handleSubmit = async () => {
    const validationError = validatePayload();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const payload = normalizePayload();

      if (tab === 'appointments') {
        if (editingItem) {
          await appointmentsService.updateAppointment(editingItem.id, payload);
        }
      }

      if (tab === 'users') {
        if (editingItem) {
          await usersService.updateUser(editingItem.id, payload);
        } else {
          await usersService.createUser(payload);
        }
      }

      if (tab === 'products') {
        if (editingItem) {
          await productsService.updateProduct(editingItem.id, payload);
        } else {
          await productsService.createProduct(payload);
        }
      }

      if (tab === 'locations') {
        if (editingItem) {
          await locationsService.updateLocation(editingItem.id, payload);
        } else {
          await locationsService.createLocation(payload);
        }
      }

      if (tab === 'services') {
        if (editingItem) {
          await serviceCatalogService.updateService(editingItem.id, payload);
        } else {
          await serviceCatalogService.createService(payload);
        }
      }

      closeDialog();
      await loadData();
    } catch (submitError) {
      setError(submitError.message || 'Luu du lieu that bai.');
    }
  };

  const handleDelete = async (item) => {
    if (tab === 'users' && item.id === user?.id) {
      setError('Ban khong the tu xoa tai khoan dang dang nhap.');
      return;
    }

    try {
      if (tab === 'appointments') {
        await appointmentsService.deleteAppointment(item.id);
      }

      if (tab === 'users') {
        await usersService.deleteUser(item.id);
      }

      if (tab === 'products') {
        await productsService.deleteProduct(item.id);
      }

      if (tab === 'locations') {
        await locationsService.deleteLocation(item.id);
      }

      if (tab === 'services') {
        await serviceCatalogService.deleteService(item.id);
      }

      await loadData();
    } catch (deleteError) {
      setError(deleteError.message || 'Xoa du lieu that bai.');
    }
  };

  const formatCellValue = (column, row) => {
    if (column === 'userId') {
      return usersMap[row[column]] || row[column];
    }

    if (column === 'locationId') {
      return locationsMap[row[column]] || row[column];
    }

    if (column === 'paymentId') {
      const payment = paymentsMap[row[column]];

      if (!payment) {
        return 'Chua co';
      }

      return `${payment.status} (#${payment.id})`;
    }

    if (column === 'price' || column === 'priceFrom') {
      return `${Number(row[column]).toLocaleString()} VND`;
    }

    if (column === 'totalPrice') {
      return `${Number(row[column] || 0).toLocaleString()} VND`;
    }

    if (column === 'homeService') {
      return row[column] ? 'Co' : 'Khong';
    }

    if (column === 'status') {
      const chipColorMap = {
        active: 'success',
        inactive: 'default',
        draft: 'warning',
        pending: 'warning',
        confirmed: 'info',
        completed: 'success',
        cancelled: 'default',
        paid: 'success'
      };

      return (
        <Chip
          label={row[column]}
          size="small"
          color={chipColorMap[row[column]] || 'default'}
          sx={{ fontWeight: 700, textTransform: 'capitalize' }}
        />
      );
    }

    if (column === 'role') {
      return (
        <Chip
          label={row[column]}
          size="small"
          color={row[column] === 'admin' ? 'secondary' : 'default'}
          sx={{ fontWeight: 700, textTransform: 'capitalize' }}
        />
      );
    }

    return String(row[column] ?? '');
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <Box
      sx={{
        maxWidth: 1280,
        mx: 'auto',
        py: 4,
        px: 2,
        background:
          'radial-gradient(circle at top left, rgba(248, 187, 208, 0.2), transparent 28%), radial-gradient(circle at top right, rgba(233, 30, 99, 0.08), transparent 22%)'
      }}
    >
      <Paper
        sx={{
          ...panelPaperSx,
          p: { xs: 3, md: 4 },
          mb: 3,
          background: 'linear-gradient(135deg, #fff6fa 0%, #ffffff 52%, #fff0f6 100%)'
        }}
      >
        <Stack spacing={1.5}>
          <Chip
            label="Admin Workspace"
            color="secondary"
            sx={{ width: 'fit-content', fontWeight: 800, letterSpacing: 0.3 }}
          />
          <Typography variant="h3" sx={{ fontWeight: 900, color: '#e91e63', lineHeight: 1.05 }}>
            Quan tri he thong
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 780, color: 'text.secondary' }}>
            Theo doi lich hen, quan ly tai khoan, san pham, chi nhanh va dich vu trong mot khu vuc lam viec gon, ro va de thao tac hon.
          </Typography>
        </Stack>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 2,
          mb: 3
        }}
      >
        {summaryCards.map((card, index) => (
          <Paper
            key={card.label}
            sx={{
              ...panelPaperSx,
              p: 3,
              minHeight: 164,
              background:
                index === 0
                  ? 'linear-gradient(180deg, rgba(233, 30, 99, 0.12) 0%, rgba(255,255,255,1) 70%)'
                  : 'linear-gradient(180deg, rgba(248, 187, 208, 0.1) 0%, rgba(255,255,255,1) 72%)'
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, fontWeight: 700 }}>
              {card.label}
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 900, color: '#2f1c2f', lineHeight: 1 }}>
              {card.value}
            </Typography>
            <Typography variant="body2" sx={{ color: '#e91e63', mt: 1, fontWeight: 700 }}>
              {card.caption}
            </Typography>
          </Paper>
        ))}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ ...panelPaperSx, p: { xs: 1.5, md: 2.5 } }}>
        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          sx={{
            mb: 2,
            px: 0.5,
            '& .MuiTabs-indicator': {
              height: 4,
              borderRadius: 2,
              backgroundColor: '#e91e63'
            }
          }}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab value="appointments" label="Lich hen" />
          <Tab value="users" label="Tai khoan" />
          <Tab value="products" label="San pham" />
          <Tab value="locations" label="Chi nhanh" />
          <Tab value="services" label="Dich vu" />
        </Tabs>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
            mb: 2,
            p: { xs: 1.5, md: 2 },
            borderRadius: 2,
            background: 'linear-gradient(90deg, rgba(248, 187, 208, 0.18), rgba(255,255,255,0))',
            flexWrap: 'wrap'
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#2f1c2f' }}>
              {activeConfig.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Dang quan ly {activeRows.length} ban ghi.
            </Typography>
          </Box>
          {canCreate && (
            <Button variant="contained" color="secondary" onClick={openCreateDialog} sx={panelButtonSx}>
              Tao moi
            </Button>
          )}
        </Box>

        <TableContainer
          sx={{
            overflowX: 'auto',
            borderRadius: 2,
            border: '1px solid rgba(47, 28, 47, 0.08)'
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#fff5f9' }}>
                {activeConfig.columns.map((column) => (
                  <TableCell key={column} sx={{ fontWeight: 800, color: '#6d3b57', whiteSpace: 'nowrap' }}>
                    {columnLabels[column] || column}
                  </TableCell>
                ))}
                <TableCell align="right" sx={{ fontWeight: 800, color: '#6d3b57', whiteSpace: 'nowrap' }}>
                  Thao tac
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {activeRows.map((row) => (
                <TableRow
                  key={row.id}
                  hover
                  sx={{
                    '& td': { py: 2 },
                    '&:last-child td': { borderBottom: 0 }
                  }}
                >
                  {activeConfig.columns.map((column) => (
                    <TableCell key={column} sx={{ whiteSpace: column === 'userId' || column === 'locationId' ? 'normal' : 'nowrap' }}>
                      {formatCellValue(column, row)}
                    </TableCell>
                  ))}
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Button size="small" onClick={() => openEditDialog(row)} sx={panelButtonSx}>
                        Sua
                      </Button>
                      <Button size="small" color="error" onClick={() => handleDelete(row)} sx={panelButtonSx}>
                        Xoa
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {activeRows.length === 0 && (
        <Alert severity="info" sx={{ mt: 2, borderRadius: 2 }}>
          Chua co du lieu cho muc nay.
        </Alert>
        )}
      </Paper>

      <Dialog open={dialogOpen} onClose={closeDialog} fullWidth maxWidth="md">
        <DialogTitle sx={{ pb: 1 }}>
          <Stack spacing={0.5}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#e91e63' }}>
              {editingItem ? 'Cap nhat' : 'Tao moi'} {activeConfig.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Dien day du thong tin truoc khi luu thay doi.
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
              gap: 2,
              mt: 1
            }}
          >
            {activeConfig.fields.map((field) => {
              if (field.type === 'select') {
                return (
                  <FormControl key={field.name} fullWidth>
                    <InputLabel>{field.label}</InputLabel>
                    <Select value={formData[field.name]} label={field.label} onChange={updateField(field.name)}>
                      {field.options.map((option) => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                );
              }

              if (field.type === 'boolean') {
                return (
                  <FormControl key={field.name} fullWidth>
                    <InputLabel>{field.label}</InputLabel>
                    <Select value={String(formData[field.name])} label={field.label} onChange={updateField(field.name)}>
                      <MenuItem value="true">true</MenuItem>
                      <MenuItem value="false">false</MenuItem>
                    </Select>
                  </FormControl>
                );
              }

              if (field.type === 'location-select') {
                return (
                  <FormControl key={field.name} fullWidth>
                    <InputLabel>{field.label}</InputLabel>
                    <Select value={formData[field.name]} label={field.label} onChange={updateField(field.name)}>
                      {data.locations.map((location) => (
                        <MenuItem key={location.id} value={location.id}>
                          {location.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                );
              }

              if (field.type === 'user-select') {
                return (
                  <FormControl key={field.name} fullWidth>
                    <InputLabel>{field.label}</InputLabel>
                    <Select value={formData[field.name]} label={field.label} onChange={updateField(field.name)}>
                      {data.users.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          {item.name} ({item.email})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                );
              }

              if (field.type === 'payment-select') {
                return (
                  <FormControl key={field.name} fullWidth>
                    <InputLabel>{field.label}</InputLabel>
                    <Select value={formData[field.name] ?? ''} label={field.label} onChange={updateField(field.name)}>
                      <MenuItem value="">Chua gan</MenuItem>
                      {data.payments.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          #{item.id} - {item.status}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                );
              }

              if (field.type === 'textarea') {
                return (
                  <TextField
                    key={field.name}
                    fullWidth
                    multiline
                    minRows={3}
                    sx={{ gridColumn: { md: '1 / -1' } }}
                    label={field.label}
                    value={formData[field.name]}
                    onChange={updateField(field.name)}
                  />
                );
              }

              return (
                <TextField
                  key={field.name}
                  fullWidth
                  type={field.type}
                  label={field.label}
                  value={formData[field.name]}
                  onChange={updateField(field.name)}
                  InputLabelProps={field.type === 'date' ? { shrink: true } : undefined}
                />
              );
            })}
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeDialog} sx={panelButtonSx}>
            Dong
          </Button>
          <Button onClick={handleSubmit} variant="contained" color="secondary" sx={panelButtonSx}>
            Luu
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminDashboardPage;
