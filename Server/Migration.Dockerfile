FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:8.0
WORKDIR "/src"
COPY ["Server.csproj", "."]
COPY ["Server.sln", "."]
RUN dotnet restore "Server.sln"
COPY . .
RUN dotnet tool install --global dotnet-ef --version 8.*
ENV PATH="$PATH:/root/.dotnet/tools"
ENTRYPOINT dotnet-ef database update