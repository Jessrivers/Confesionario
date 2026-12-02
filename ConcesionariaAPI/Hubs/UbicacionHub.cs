using Microsoft.AspNetCore.SignalR;

namespace ConcesionariaAPI.Hubs
{
    public class UbicacionHub : Hub
    {
        public async Task CompartirUbicacion(double lat, double lng)
        {
            await Clients.All.SendAsync("RecibirUbicacion", lat, lng);
        }
    }
}