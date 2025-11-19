// In-memory storage untuk demo
let events = [
    {
        id: 1,
        title: "Web Development Workshop",
        description: "Workshop belajar web development modern dengan React dan Node.js",
        date: "2024-12-15",
        time: "14:00",
        location: "Gedung Teknik Lt. 3",
        category: "Workshop",
        organizer: "HMTI",
        image: "https://via.placeholder.com/400x200/4A90E2/FFFFFF?text=Web+Dev+Workshop",
        participants: 45,
        maxParticipants: 50,
        createdBy: 1,
        createdAt: new Date('2024-01-10')
    },
    {
        id: 2,
        title: "Seminar Kewirausahaan",
        description: "Seminar tentang peluang bisnis di era digital bersama founder startup sukses",
        date: "2024-12-20",
        time: "09:00",
        location: "Auditorium Kampus",
        category: "Seminar",
        organizer: "BEM Kampus",
        image: "https://via.placeholder.com/400x200/50C878/FFFFFF?text=Entrepreneurship+Seminar",
        participants: 120,
        maxParticipants: 200,
        createdBy: 1,
        createdAt: new Date('2024-01-08')
    },
    {
        id: 3,
        title: "Lomba Coding Competition",
        description: "Kompetisi coding untuk mahasiswa dengan hadiah total 10 juta rupiah",
        date: "2024-12-25",
        time: "10:00",
        location: "Lab Komputer 1",
        category: "Competition",
        organizer: "UKM Programming",
        image: "https://via.placeholder.com/400x200/FF6B6B/FFFFFF?text=Coding+Competition",
        participants: 30,
        maxParticipants: 40,
        createdBy: 1,
        createdAt: new Date('2024-01-05')
    }
];

let nextId = 4;

class EventsService {
    getAllEvents(filters = {}) {
        let filteredEvents = [...events];
        
        if (filters.category) {
            filteredEvents = filteredEvents.filter(event => 
                event.category.toLowerCase().includes(filters.category.toLowerCase())
            );
        }
        
        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filteredEvents = filteredEvents.filter(event => 
                event.title.toLowerCase().includes(searchLower) ||
                event.description.toLowerCase().includes(searchLower) ||
                event.organizer.toLowerCase().includes(searchLower)
            );
        }
        
        filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        return filteredEvents;
    }
    
    getEventById(id) {
        return events.find(event => event.id === parseInt(id));
    }
    
    createEvent(eventData, userId) {
        const newEvent = {
            id: nextId++,
            ...eventData,
            participants: 0,
            createdBy: userId,
            createdAt: new Date()
        };
        
        events.push(newEvent);
        return newEvent;
    }
    
    updateEvent(id, eventData) {
        const eventIndex = events.findIndex(event => event.id === parseInt(id));
        
        if (eventIndex === -1) return null;
        
        events[eventIndex] = {
            ...events[eventIndex],
            ...eventData,
            id: parseInt(id)
        };
        
        return events[eventIndex];
    }
    
    deleteEvent(id) {
        const eventIndex = events.findIndex(event => event.id === parseInt(id));
        if (eventIndex === -1) return false;
        
        events.splice(eventIndex, 1);
        return true;
    }
    
    registerForEvent(eventId, userId) {
        const event = this.getEventById(eventId);
        
        if (!event) {
            return { success: false, message: 'Event tidak ditemukan' };
        }
        
        if (event.participants >= event.maxParticipants) {
            return { success: false, message: 'Event sudah penuh' };
        }
        
        event.participants += 1;
        return { 
            success: true, 
            message: 'Berhasil mendaftar event',
            event: event
        };
    }
}

module.exports = new EventsService();