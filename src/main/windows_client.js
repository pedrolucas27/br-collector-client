const { exec } = require('child_process');

const listBRCollectorServices = (callback) => {
  const command = `powershell -Command "Get-CimInstance -ClassName Win32_Service -Filter \\"Name LIKE 'br-collector-opcda_%'\\" | ForEach-Object { $service = $_; $ports = @(); $ports += Get-NetTCPConnection -State Listen | Where-Object { $_.OwningProcess -eq $service.ProcessId } | Select-Object LocalPort, @{Name='Protocol'; Expression={'TCP'}}; $ports += Get-NetUDPEndpoint | Where-Object { $_.OwningProcess -eq $service.ProcessId } | Select-Object LocalPort, @{Name='Protocol'; Expression={'UDP'}}; [PSCustomObject]@{ Name = $service.Name; Status = $service.State; Ports = $ports } } | ConvertTo-Json -Depth 4"`;

  exec(command, { maxBuffer: 1024 * 500 }, (error, stdout, stderr) => {
    let services = [];

    if (error) {
      console.error(`Erro ao listar serviços: ${error.message}`);
      callback(services);
      return;
    }

    try {
      const output = JSON.parse(stdout);
      services = Array.isArray(output) ? output : [output];
    } catch (e) {
      console.error('Erro ao parsear JSON:', e);
    }

    callback(services);
  });
}

export { listBRCollectorServices };

