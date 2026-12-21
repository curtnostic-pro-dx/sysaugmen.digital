# sysaugmen.digital — .NET 11 Blazor landing page
# Draft prepared 2026-12-21. Not placed in the project yet (Curtis approves first).
# Base images verified 2026-12-21: Microsoft Learn .NET Docker tutorial uses
# mcr.microsoft.com/dotnet/sdk:11.0 (build) and .../aspnet:11.0 (runtime).

FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish "sysaugmen.digital.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:11.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
# Container Apps ingress terminates TLS and forwards plain HTTP to this port.
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "sysaugmen.digital.dll"]
