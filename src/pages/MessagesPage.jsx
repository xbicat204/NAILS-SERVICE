import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Box, Button, Chip, Divider, Grid, Paper, Stack, TextField, Typography } from '@mui/material';
import dayjs from 'dayjs';
import PageLoader from '../components/common/PageLoader';
import { useAuth } from '../contexts/AuthContext';
import { messagesService } from '../services/messagesService';
import { usersService } from '../services/usersService';
import { actionButtonSx, formCardSx, formPageSx, heroCardSx, sectionCardSx, subtleButtonSx } from '../styles/formStyles';

const messageBubbleSx = (isOwn) => ({
  maxWidth: '80%',
  alignSelf: isOwn ? 'flex-end' : 'flex-start',
  px: 2,
  py: 1.5,
  borderRadius: 2,
  border: '1px solid rgba(233, 30, 99, 0.08)',
  background: isOwn ? 'linear-gradient(135deg, #ffe5f0 0%, #fff4f8 100%)' : '#fff',
  boxShadow: '0 10px 24px rgba(47, 28, 47, 0.06)'
});

const MessagesPage = () => {
  const { isAdmin, user } = useAuth();
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [messageData, userData] = await Promise.all([
          messagesService.getMessages({ _sort: 'createdAt', _order: 'asc' }),
          isAdmin ? usersService.getUsers() : Promise.resolve([])
        ]);

        setMessages(messageData);

        if (isAdmin) {
          const userAccounts = userData.filter((item) => item.role === 'user');
          setUsers(userAccounts);
          setSelectedUserId((current) => current ?? userAccounts[0]?.id ?? null);
        }

        setError('');
      } catch (loadError) {
        setError(loadError.message || 'Khong the tai tin nhan.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [isAdmin]);

  const conversationSummaries = useMemo(() => {
    if (!isAdmin) {
      return [];
    }

    return users
      .map((account) => {
        const conversationMessages = messages.filter((message) => Number(message.userId) === Number(account.id));
        const lastMessage = conversationMessages.at(-1) || null;
        const unreadCount = conversationMessages.filter((message) => message.senderRole === 'user' && !message.isRead).length;

        return {
          ...account,
          lastMessage,
          unreadCount
        };
      })
      .sort((first, second) => {
        const firstTime = first.lastMessage?.createdAt ? new Date(first.lastMessage.createdAt).getTime() : 0;
        const secondTime = second.lastMessage?.createdAt ? new Date(second.lastMessage.createdAt).getTime() : 0;

        if (firstTime === secondTime) {
          return first.name.localeCompare(second.name);
        }

        return secondTime - firstTime;
      });
  }, [isAdmin, messages, users]);

  useEffect(() => {
    if (!isAdmin || selectedUserId) {
      return;
    }

    if (conversationSummaries[0]?.id) {
      setSelectedUserId(conversationSummaries[0].id);
    }
  }, [conversationSummaries, isAdmin, selectedUserId]);

  const activeUserId = isAdmin ? selectedUserId : user?.id;

  const activeMessages = useMemo(() => {
    if (!activeUserId) {
      return [];
    }

    return messages.filter((message) => Number(message.userId) === Number(activeUserId));
  }, [activeUserId, messages]);

  const activeConversationUser = useMemo(() => {
    if (!isAdmin) {
      return user;
    }

    return users.find((item) => Number(item.id) === Number(selectedUserId)) || null;
  }, [isAdmin, selectedUserId, user, users]);

  const unreadIncomingIds = useMemo(() => {
    return activeMessages
      .filter((message) => {
        if (message.isRead) {
          return false;
        }

        return isAdmin ? message.senderRole === 'user' : message.senderRole === 'admin';
      })
      .map((message) => message.id);
  }, [activeMessages, isAdmin]);

  useEffect(() => {
    if (unreadIncomingIds.length === 0) {
      return;
    }

    let ignore = false;

    const markAsRead = async () => {
      const readAt = new Date().toISOString();
      const unreadSet = new Set(unreadIncomingIds);
      const toUpdate = activeMessages.filter((message) => unreadSet.has(message.id));

      try {
        await Promise.all(
          toUpdate.map((message) =>
            messagesService.updateMessage(message.id, {
              ...message,
              isRead: true,
              readAt
            })
          )
        );

        if (ignore) {
          return;
        }

        setMessages((prev) =>
          prev.map((message) =>
            unreadSet.has(message.id)
              ? {
                  ...message,
                  isRead: true,
                  readAt
                }
              : message
          )
        );
      } catch (updateError) {
        if (!ignore) {
          setError(updateError.message || 'Khong the cap nhat trang thai da doc.');
        }
      }
    };

    markAsRead();

    return () => {
      ignore = true;
    };
  }, [activeMessages, unreadIncomingIds]);

  const handleSendMessage = async () => {
    if (!draft.trim()) {
      setError('Vui long nhap noi dung tin nhan.');
      return;
    }

    if (!activeUserId) {
      setError('Chua xac dinh duoc nguoi nhan.');
      return;
    }

    setSending(true);
    setError('');

    try {
      const createdMessage = await messagesService.createMessage({
        userId: Number(activeUserId),
        senderId: Number(user.id),
        senderName: user.name,
        senderRole: user.role,
        content: draft.trim(),
        createdAt: new Date().toISOString(),
        isRead: false,
        readAt: null
      });

      setMessages((prev) => [...prev, createdMessage]);
      setDraft('');
    } catch (sendError) {
      setError(sendError.message || 'Gui tin nhan that bai.');
    } finally {
      setSending(false);
    }
  };

  const titleText = isAdmin ? 'Ho tro va tin nhan nguoi dung' : 'Nhan tin voi admin';
  const subtitleText = isAdmin
    ? 'Theo doi hoi thoai, tra loi user va xu ly cac cau hoi phat sinh tu booking.'
    : 'Gui cau hoi cho admin khi ban can ho tro dat lich, doi gio hen hoac thong tin dich vu.';

  if (loading) {
    return <PageLoader />;
  }

  return (
    <Box sx={{ ...formPageSx, maxWidth: 1240 }}>
      <Paper sx={heroCardSx}>
        <Stack spacing={1.2}>
          <Chip label={isAdmin ? 'Admin Inbox' : 'Support Chat'} color="secondary" sx={{ width: 'fit-content' }} />
          <Typography variant="h3" sx={{ color: '#e91e63', lineHeight: 1.05 }}>
            {titleText}
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 760 }}>
            {subtitleText}
          </Typography>
        </Stack>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {isAdmin && (
          <Grid item xs={12} md={4} lg={3.5}>
            <Paper sx={{ ...formCardSx, height: '100%' }}>
              <Stack spacing={1.5}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#2f1c2f' }}>
                  Hoi thoai
                </Typography>
                {conversationSummaries.length === 0 && (
                  <Alert severity="info">Chua co tai khoan user nao trong he thong.</Alert>
                )}
                {conversationSummaries.map((account) => {
                  const isSelected = Number(account.id) === Number(selectedUserId);
                  const preview = account.lastMessage?.content || 'Chua co tin nhan';

                  return (
                    <Paper
                      key={account.id}
                      variant="outlined"
                      onClick={() => setSelectedUserId(account.id)}
                      sx={{
                        ...sectionCardSx,
                        cursor: 'pointer',
                        borderColor: isSelected ? '#e91e63' : 'rgba(233, 30, 99, 0.08)',
                        backgroundColor: isSelected ? '#fff4f8' : '#fff'
                      }}
                    >
                      <Stack spacing={0.75}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                            {account.name}
                          </Typography>
                          {account.unreadCount > 0 && <Chip size="small" color="secondary" label={`${account.unreadCount} moi`} />}
                        </Stack>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {account.email}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#6d3b57' }}>
                          {preview.length > 72 ? `${preview.slice(0, 72)}...` : preview}
                        </Typography>
                      </Stack>
                    </Paper>
                  );
                })}
              </Stack>
            </Paper>
          </Grid>
        )}

        <Grid item xs={12} md={isAdmin ? 8 : 12} lg={isAdmin ? 8.5 : 12}>
          <Paper sx={formCardSx}>
            <Stack spacing={2.5}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={1.25}
              >
                <Box>
                  <Typography variant="h5" sx={{ color: '#2f1c2f', fontWeight: 800 }}>
                    {isAdmin ? activeConversationUser?.name || 'Chon user de nhan tin' : 'Admin Pink Beauty Hub'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {isAdmin
                      ? activeConversationUser?.email || 'Hoi thoai duoc sap xep theo tin nhan moi nhat.'
                      : 'Admin se tra loi trong mock data va cung man hinh nay.'}
                  </Typography>
                </Box>
                <Chip
                  color="secondary"
                  label={`${activeMessages.length} tin nhan`}
                  sx={{ fontWeight: 800 }}
                />
              </Stack>

              <Divider />

              <Stack
                spacing={1.5}
                sx={{
                  minHeight: 420,
                  maxHeight: 520,
                  overflowY: 'auto',
                  p: 0.5,
                  background: 'linear-gradient(180deg, rgba(255,245,250,0.7) 0%, rgba(255,255,255,1) 100%)',
                  borderRadius: 2
                }}
              >
                {activeMessages.length === 0 ? (
                  <Alert severity="info" sx={{ alignSelf: 'flex-start' }}>
                    {isAdmin
                      ? 'Hoi thoai nay chua co tin nhan. Ban co the chu dong nhan tin cho user.'
                      : 'Chua co tin nhan nao. Hay gui cau hoi dau tien cho admin.'}
                  </Alert>
                ) : (
                  activeMessages.map((message) => {
                    const isOwn = Number(message.senderId) === Number(user.id);

                    return (
                      <Box key={message.id} sx={messageBubbleSx(isOwn)}>
                        <Typography variant="caption" sx={{ display: 'block', mb: 0.6, color: '#7c6176', fontWeight: 700 }}>
                          {message.senderName} • {dayjs(message.createdAt).format('HH:mm DD/MM/YYYY')}
                        </Typography>
                        <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                          {message.content}
                        </Typography>
                        <Typography variant="caption" sx={{ display: 'block', mt: 0.75, color: 'text.secondary' }}>
                          {message.isRead ? 'Da doc' : 'Da gui'}
                        </Typography>
                      </Box>
                    );
                  })
                )}
              </Stack>

              <Paper sx={{ ...sectionCardSx, backgroundColor: '#fff7fa' }}>
                <Stack spacing={1.5}>
                  <TextField
                    label="Noi dung tin nhan"
                    multiline
                    minRows={4}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder={isAdmin ? 'Nhap noi dung phan hoi cho user...' : 'Mo ta van de cua ban cho admin...'}
                    fullWidth
                  />
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <Button variant="contained" color="secondary" onClick={handleSendMessage} disabled={sending} sx={actionButtonSx}>
                      {sending ? 'Dang gui...' : 'Gui tin nhan'}
                    </Button>
                    <Button variant="outlined" color="secondary" onClick={() => setDraft('')} disabled={sending || !draft} sx={subtleButtonSx}>
                      Xoa nhap
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MessagesPage;
