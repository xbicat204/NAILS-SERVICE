import React from 'react';
import { Box, Button, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import { Fade, Slide } from 'react-awesome-reveal';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { actionButtonSx, formCardSx, formPageSx, heroCardSx, sectionCardSx } from '../styles/formStyles';

const strengths = [
  {
    value: '5+',
    label: 'Chi nhanh',
    description: 'Phu song nhieu khu vuc tai Da Nang de khach de dat lich va di chuyen.'
  },
  {
    value: '30p',
    label: 'Xu ly nhanh',
    description: 'Nhieu goi cham soc co the hoan thanh gon trong khung gio linh hoat.'
  },
  {
    value: 'Home',
    label: 'Tai nha',
    description: 'Ho tro lich hen tai nha cho nhung khach can su tien loi va rieng tu.'
  }
];

const serviceHighlights = [
  {
    title: 'Nail Care',
    description: 'Cat da, son gel, duong mong va giu tong mau sach se, hien dai.',
    image: require('../assets/img/dv1.jpg')
  },
  {
    title: 'Nail Art',
    description: 'Ve nail, ombre, style Han va cac mau thiet ke theo tone rieng.',
    image: require('../assets/img/dv2.jpg')
  },
  {
    title: 'Spa Combo',
    description: 'Ket hop cham soc tay chan va thu gian nhe de tang trai nghiem.',
    image: require('../assets/img/dv3.jpg')
  }
];

const AboutPage = () => {
  return (
    <Box sx={{ ...formPageSx, maxWidth: 1220 }}>
      <Fade triggerOnce>
        <Paper sx={{ ...heroCardSx, overflow: 'hidden' }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Stack spacing={1.5}>
                <Chip label="About Pink Beauty Hub" color="secondary" sx={{ width: 'fit-content', fontWeight: 800 }} />
                <Typography variant="h3" sx={{ color: '#e91e63', lineHeight: 1.02 }}>
                  Lam dep gon, sach,
                  <br />
                  de dat lich va de quay lai.
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 560 }}>
                  Pink Beauty Hub tap trung vao trai nghiem dat lich de hieu, khung gio ro rang va dich vu nails duoc thiet ke gon cho nhung nhu cau pho bien nhat cua khach hang.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
                  <Link to="/services" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="secondary" sx={actionButtonSx}>
                      Xem chi nhanh
                    </Button>
                  </Link>
                  <Link to="/products" style={{ textDecoration: 'none' }}>
                    <Button variant="outlined" color="secondary" sx={actionButtonSx}>
                      Xem san pham
                    </Button>
                  </Link>
                </Stack>
              </Stack>
            </Grid>

            <Grid item xs={12} md={6}>
              <Slide direction="up" triggerOnce>
                <Box
                  component={motion.img}
                  src={require('../assets/img/doingu.jpg')}
                  alt="Pink Beauty Hub team"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  sx={{
                    width: '100%',
                    height: { xs: 300, md: 420 },
                    objectFit: 'cover',
                    border: '1px solid rgba(47, 28, 47, 0.08)',
                    boxShadow: '0 22px 44px rgba(47, 28, 47, 0.12)'
                  }}
                />
              </Slide>
            </Grid>
          </Grid>
        </Paper>
      </Fade>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 2,
          mb: 3
        }}
      >
        {strengths.map((item) => (
          <Paper key={item.label} sx={formCardSx}>
            <Typography variant="h3" sx={{ color: '#2f1c2f', fontWeight: 900, lineHeight: 1 }}>
              {item.value}
            </Typography>
            <Typography variant="h6" sx={{ mt: 1, mb: 1, color: '#e91e63', fontWeight: 800 }}>
              {item.label}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {item.description}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={formCardSx}>
            <Typography variant="h5" sx={{ color: '#e91e63', fontWeight: 800, mb: 2 }}>
              Su menh cua chung toi
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
              Mang den trai nghiem lam nails ro rang hon tu luc chon chi nhanh, chon gio cho den luc thanh toan. It thao tac hon, giao dien de dung hon, va thong tin luon du de khach ra quyet dinh nhanh.
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              Ben canh dich vu tai chi nhanh, Pink Beauty Hub con mo rong cac goi dat lich tai nha va bo san pham cham soc de khach co the tiep tuc giu form mong dep sau khi roi tiem.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ ...formCardSx, height: '100%', background: 'linear-gradient(135deg, #fff1f6 0%, #ffffff 100%)' }}>
            <Typography variant="h5" sx={{ color: '#e91e63', fontWeight: 800, mb: 2 }}>
              Dieu khach hang can
            </Typography>
            <Stack spacing={1.5}>
              {[
                'Khung gio de chon va tranh trung lich.',
                'Thong tin chi nhanh, gia va dich vu ro rang.',
                'Giao dien dat lich nhanh, khong can doan thao tac tiep theo.',
                'Khu quan tri don gian de admin theo doi booking.'
              ].map((item) => (
                <Box key={item} sx={{ ...sectionCardSx, p: 2 }}>
                  <Typography variant="body1" sx={{ fontWeight: 700, color: '#2f1c2f' }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ ...formCardSx, mb: 3 }}>
        <Typography variant="h4" sx={{ color: '#e91e63', fontWeight: 800, mb: 2 }}>
          Cac nhom dich vu noi bat
        </Typography>
        <Grid container spacing={3}>
          {serviceHighlights.map((service) => (
            <Grid item xs={12} md={4} key={service.title}>
              <Paper sx={{ ...sectionCardSx, height: '100%', p: 0, overflow: 'hidden' }}>
                <Box
                  component={motion.img}
                  src={service.image}
                  alt={service.title}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.25 }}
                  sx={{
                    width: '100%',
                    height: 220,
                    objectFit: 'cover',
                    borderBottom: '1px solid rgba(47, 28, 47, 0.08)'
                  }}
                />
                <Box sx={{ p: 2.5 }}>
                  <Typography variant="h6" sx={{ color: '#2f1c2f', fontWeight: 800, mb: 1 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {service.description}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Paper
        sx={{
          ...formCardSx,
          background: 'linear-gradient(135deg, rgba(233, 30, 99, 0.12), rgba(255,255,255,1) 65%)'
        }}
      >
        <Stack spacing={1.5} alignItems="flex-start">
          <Typography variant="h4" sx={{ color: '#e91e63', fontWeight: 900 }}>
            San sang trai nghiem Pink Beauty Hub
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 760 }}>
            Neu ban muon tim chi nhanh gan nhat, dat lich tai nha, hoac xem bo san pham cham soc mong, cac khu vuc do da co san ngay trong website.
          </Typography>
          <Link to="/services" style={{ textDecoration: 'none' }}>
            <Button variant="contained" color="secondary" sx={actionButtonSx}>
              Dat lich ngay
            </Button>
          </Link>
        </Stack>
      </Paper>
    </Box>
  );
};

export default AboutPage;
