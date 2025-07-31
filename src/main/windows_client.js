const { exec } = require('child_process');

const listBRCollectorServices = (callback) => {
  const command = `powershell -Command "Get-CimInstance -ClassName Win32_Service -Filter \\"Name LIKE 'br-collector-opcda_%'\\" | ForEach-Object { $service = $_; $ports = @(); $ports += Get-NetTCPConnection -State Listen | Where-Object { $_.OwningProcess -eq $service.ProcessId } | Select-Object LocalPort, @{Name='Protocol'; Expression={'TCP'}}; $ports += Get-NetUDPEndpoint | Where-Object { $_.OwningProcess -eq $service.ProcessId } | Select-Object LocalPort, @{Name='Protocol'; Expression={'UDP'}}; [PSCustomObject]@{ name = $service.Name; status = $service.State; ports = $ports } } | ConvertTo-Json -Depth 4"`;

  exec(command, { maxBuffer: 1024 * 500 }, (error, stdout, stderr) => {
    const services = [];

    if (error) {
      console.error('Erro ao executar o comando PowerShell:', error.message);
      return callback(services);
    }

    if (stderr && stderr.trim()) {
      console.warn('stderr retornado pelo PowerShell:', stderr.trim());
    }

    if (!stdout || !stdout.trim()) {
      console.error('Nenhuma saída retornada pelo comando. Verifique se os serviços estão ativos.');
      return callback(services);
    }

    try {
      const json = JSON.parse(stdout);
      const result = Array.isArray(json) ? json : [json];
      return callback(result);
    } catch (parseError) {
      console.error('Erro ao parsear JSON da saída:', parseError.message);
      console.debug('Saída bruta recebida:', stdout);
      return callback(services);
    }
  });
};

export { listBRCollectorServices };

