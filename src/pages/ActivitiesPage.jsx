import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import dayjs from 'dayjs';
import { Link } from 'react-router-dom';
import PageLoader from '../components/common/PageLoader';
import { useAuth } from '../contexts/AuthContext';
import { appointmentsService } from '../services/appointmentsService';
import { locationsService } from '../services/locationsService';
import { serviceCatalogService } from '../services/serviceCatalogService';
import { actionButtonSx, formCardSx, formPageSx, heroCardSx, sectionCardSx, subtleButtonSx } from '../styles/formStyles';

const ActivitiesPage = () => {
  const { isAdmin, user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [editForm, setEditForm] = useState({ date: '', time: '', notes: '', status: '' });

  const loadAppointments = useCallback(async () => {
    try {
      setLoading(true);
      const [appointmentData, locationData, serviceData] = await Promise.all([
        appointmentsService.getAppointments({
          _sort: 'createdAt',
          _order: 'desc'
        }),
        locationsService.getLocations(),
        serviceCatalogService.getServices()
      ]);

      const normalizedEmail = user.email?.trim().toLowerCase();
      const ownAppointments = appointmentData.filter(
        (appointment) =>
          appointment.userId === user.id ||
          appointment.userId === Number(user.id) ||
          appointment.email?.trim().toLowerCase() === normalizedEmail
      );

      setAppointments(ownAppointments);
      setLocations(locationData);
      setServices(serviceData);
      setError('');
    } catch (loadError) {
      setError(loadError.message || 'Khong the tai lich hen.');
    } finally {
      setLoading(false);
    }
  }, [user.email, user.id]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const locationsMap = useMemo(
    () => Object.fromEntries(locations.map((location) => [location.id, location])),
    [locations]
  );

  const servicesMap = useMemo(
    () => Object.fromEntries(services.map((service) => [service.id, service])),
    [services]
  );

  const displayStatus = (appointment) => {
    if (appointment.status === 'cancelled') {
      return { label: 'Da huy', color: 'default' };
    }

    const appointmentTime = dayjs(`${appointment.date} ${appointment.time}`);

    if (appointmentTime.isAfter(dayjs())) {
      return { label: 'Sap dien ra', color: 'info' };
    }

    if (dayjs().diff(appointmentTime, 'minute') <= 60) {
      return { label: 'Dang dien ra', color: 'warning' };
    }

    return { label: 'Da hoan thanh', color: 'success' };
  };

  const openEditDialog = (appointment) => {
    setEditingAppointment(appointment);
    setEditForm({
      date: appointment.date,
      time: appointment.time,
      notes: appointment.notes || '',
      status: appointment.status
    });
  };

  const closeEditDialog = () => {
    setEditingAppointment(null);
  };

  const updateEditField = (field) => (event) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleUpdateAppointment = async () => {
    if (!editingAppointment) {
      return;
    }

    try {
      const conflictCandidates = await appointmentsService.getAppointments({
        locationId: editingAppointment.locationId,
        date: editForm.date,
        time: editForm.time
      });

      const hasConflict = conflictCandidates.some(
        (appointment) => appointment.id !== editingAppointment.id && appointment.status !== 'cancelled'
      );

      if (hasConflict) {
        setError('Khung gio moi dang bi trung voi mot lich hen khac.');
        return;
      }

      await appointmentsService.updateAppointment(editingAppointment.id, {
        ...editingAppointment,
        date: editForm.date,
        time: editForm.time,
        notes: editForm.notes,
        status: editForm.status
      });

      closeEditDialog();
      await loadAppointments();
    } catch (updateError) {
      setError(updateError.message || 'Cap nhat lich hen that bai.');
    }
  };

  const handleCancelAppointment = async (appointment) => {
    try {
      await appointmentsService.updateAppointment(appointment.id, {
        ...appointment,
        status: 'cancelled'
      });
      await loadAppointments();
    } catch (cancelError) {
      setError(cancelError.message || 'Khong the huy lich hen.');
    }
  };

  const handleDeleteAppointment = async (appointmentId) => {
    try {
      await appointmentsService.deleteAppointment(appointmentId);
      await loadAppointments();
    } catch (deleteError) {
      setError(deleteError.message || 'Khong the xoa lich hen.');
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  if (isAdmin) {
    return (
      <Box sx={{ ...formPageSx, maxWidth: 900 }}>
        <Paper sx={heroCardSx}>
          <Typography variant="h4" sx={{ color: '#e91e63', mb: 2 }}>
            Lich hen cua admin
          </Typography>
          <Alert severity="info" sx={{ mb: 2 }}>
            Tai khoan admin khong dung trang nay de xem lich hen. Vui long vao khu quan tri de xem toan bo booking cua user.
          </Alert>
          <Link to="/admin" style={{ textDecoration: 'none' }}>
            <Button variant="contained" color="secondary" sx={actionButtonSx}>
              Mo khu quan tri
            </Button>
          </Link>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ ...formPageSx, maxWidth: 1120 }}>
      <Paper sx={heroCardSx}>
        <Typography variant="h3" sx={{ color: '#e91e63', lineHeight: 1.05, mb: 1 }}>
          Lich hen cua ban
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Theo doi lich hen da dat, cap nhat thong tin khi can va xu ly nhung lich khong con phu hop.
        </Typography>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Stack spacing={2.5}>
        {appointments.map((appointment) => {
          const location = locationsMap[appointment.locationId];
          const status = displayStatus(appointment);
          const appointmentServices = appointment.serviceIds.map((serviceId) => servicesMap[serviceId]?.name).filter(Boolean);

          return (
            <Paper key={appointment.id} sx={formCardSx}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} md={8}>
                  <Stack spacing={1.2}>
                    <Box>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: '#2f1c2f' }}>
                        {location?.name || 'Chi nhanh'}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {location?.address}
                      </Typography>
                    </Box>
                    <Box sx={{ ...sectionCardSx, p: 2 }}>
                      <Stack spacing={0.9}>
                        <Typography><strong>Ngay:</strong> {appointment.date}</Typography>
                        <Typography><strong>Gio:</strong> {appointment.time}</Typography>
                        <Typography><strong>Dich vu:</strong> {appointmentServices.join(', ')}</Typography>
                        <Typography><strong>Ky thuat vien:</strong> {appointment.technicians.join(', ')}</Typography>
                        <Typography><strong>Ghi chu:</strong> {appointment.notes || 'Khong co'}</Typography>
                        <Typography><strong>Tong tien:</strong> {appointment.totalPrice.toLocaleString()} VND</Typography>
                      </Stack>
                    </Box>
                  </Stack>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Stack spacing={1.2} alignItems={{ xs: 'stretch', md: 'flex-end' }} height="100%" justifyContent="space-between">
                    <Chip label={status.label} color={status.color} sx={{ alignSelf: { xs: 'flex-start', md: 'flex-end' } }} />
                    <Stack spacing={1} sx={{ width: { xs: '100%', md: 'auto' } }}>
                      <Button variant="outlined" color="secondary" onClick={() => openEditDialog(appointment)} sx={subtleButtonSx}>
                        Sua
                      </Button>
                      <Button variant="outlined" color="warning" onClick={() => handleCancelAppointment(appointment)} sx={subtleButtonSx}>
                        Huy lich
                      </Button>
                      <Button variant="outlined" color="error" onClick={() => handleDeleteAppointment(appointment.id)} sx={subtleButtonSx}>
                        Xoa
                      </Button>
                    </Stack>
                  </Stack>
                </Grid>
              </Grid>
            </Paper>
          );
        })}

        {appointments.length === 0 && <Alert severity="info">Ban chua co lich hen nao tren JSON Server.</Alert>}
      </Stack>

      <Dialog open={Boolean(editingAppointment)} onClose={closeEditDialog} fullWidth maxWidth="md">
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#e91e63' }}>
            Cap nhat lich hen
          </Typography>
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
            <TextField
              fullWidth
              type="date"
              label="Ngay"
              value={editForm.date}
              onChange={updateEditField('date')}
              InputLabelProps={{ shrink: true }}
            />
            <TextField fullWidth label="Gio" value={editForm.time} onChange={updateEditField('time')} />
            <FormControl fullWidth>
              <InputLabel>Trang thai</InputLabel>
              <Select value={editForm.status} label="Trang thai" onChange={updateEditField('status')}>
                <MenuItem value="pending">pending</MenuItem>
                <MenuItem value="confirmed">confirmed</MenuItem>
                <MenuItem value="completed">completed</MenuItem>
                <MenuItem value="cancelled">cancelled</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              multiline
              minRows={4}
              sx={{ gridColumn: { md: '1 / -1' } }}
              label="Ghi chu"
              value={editForm.notes}
              onChange={updateEditField('notes')}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeEditDialog} sx={subtleButtonSx}>
            Dong
          </Button>
          <Button onClick={handleUpdateAppointment} variant="contained" color="secondary" sx={actionButtonSx}>
            Luu thay doi
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ActivitiesPage;



