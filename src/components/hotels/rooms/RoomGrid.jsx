import RoomCard from "./RoomCard";

export default function RoomGrid({
  rooms,
  hotelImage,
  selectedRoomId,
  onSelectRoom,
}) {
  if (rooms.length === 0) {
    return (
      <p className="rounded-xl border border-gray-100 bg-white px-6 py-12 text-center text-sm text-gray-500">
        No rooms match these filters. Try changing the room type or guest count.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          hotelImage={hotelImage}
          isSelected={room.id === selectedRoomId}
          onSelect={() => onSelectRoom(room.id)}
        />
      ))}
    </div>
  );
}
