import { EventEmitter } from "events";
const booking = new EventEmitter();

booking.on('booked',(user)=>{
    console.log('Email sent to ${user}')
})

booking.on('booked',(user)=>{
    console.log('Ticket Generated to ${user}')
})

booking.on('booked',(user,seattype)=>{
    console.log('Booking recorded in the system for ${user}, seattype- %{seattype}')
})

booking.emit('booked','Manish','VIP')
booking.emit('booked','Komal','Normal')
booking.emit('booked','Rishi','Gold')