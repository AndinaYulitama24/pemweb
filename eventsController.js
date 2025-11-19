const eventsService = require('../services/eventsService');

const eventsController = {
    getAllEvents: (req, res) => {
        try {
            const { category, search } = req.query;
            const filters = {};
            
            if (category) filters.category = category;
            if (search) filters.search = search;
            
            const events = eventsService.getAllEvents(filters);
            
            res.json({
                success: true,
                message: `🎯 Berhasil mengambil ${events.length} event`,
                data: events,
                total: events.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Gagal mengambil data events',
                error: error.message
            });
        }
    },
    
    getEventById: (req, res) => {
        try {
            const { id } = req.params;
            const event = eventsService.getEventById(id);
            
            if (!event) {
                return res.status(404).json({
                    success: false,
                    message: '❌ Event tidak ditemukan'
                });
            }
            
            res.json({
                success: true,
                message: '🎯 Berhasil mengambil data event',
                data: event
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Gagal mengambil data event',
                error: error.message
            });
        }
    },
    
    createEvent: (req, res) => {
        try {
            const eventData = req.body;
            const userId = req.user.id;
            
            const requiredFields = ['title', 'description', 'date', 'time', 'location', 'category', 'organizer'];
            const missingFields = requiredFields.filter(field => !eventData[field]);
            
            if (missingFields.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: `Field berikut harus diisi: ${missingFields.join(', ')}`
                });
            }
            
            const newEvent = eventsService.createEvent(eventData, userId);
            
            res.status(201).json({
                success: true,
                message: '✅ Event berhasil dibuat',
                data: newEvent
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Gagal membuat event',
                error: error.message
            });
        }
    },
    
    updateEvent: (req, res) => {
        try {
            const { id } = req.params;
            const eventData = req.body;
            
            const updatedEvent = eventsService.updateEvent(id, eventData);
            
            if (!updatedEvent) {
                return res.status(404).json({
                    success: false,
                    message: '❌ Event tidak ditemukan'
                });
            }
            
            res.json({
                success: true,
                message: '✅ Event berhasil diupdate',
                data: updatedEvent
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Gagal mengupdate event',
                error: error.message
            });
        }
    },
    
    deleteEvent: (req, res) => {
        try {
            const { id } = req.params;
            
            const isDeleted = eventsService.deleteEvent(id);
            
            if (!isDeleted) {
                return res.status(404).json({
                    success: false,
                    message: '❌ Event tidak ditemukan'
                });
            }
            
            res.json({
                success: true,
                message: '✅ Event berhasil dihapus'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Gagal menghapus event',
                error: error.message
            });
        }
    },
    
    registerForEvent: (req, res) => {
        try {
            const { id } = req.params;
            const userId = req.user.id;
            
            const result = eventsService.registerForEvent(id, userId);
            
            if (!result.success) {
                return res.status(400).json({
                    success: false,
                    message: result.message
                });
            }
            
            res.json({
                success: true,
                message: '🎉 ' + result.message,
                data: result.event
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Gagal mendaftar event',
                error: error.message
            });
        }
    }
};

module.exports = eventsController;