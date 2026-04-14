import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function descuentoEstudiantil(codigo: string): number {
  const ultimosDos = codigo.slice(-2);
  const porcentaje = parseInt(ultimosDos, 10);
  return Number.isNaN(porcentaje) ? 0 : porcentaje;
}

abstract class Consulta {
  protected sintomas: string;

  constructor(sintomas: string) {
    this.sintomas = sintomas;
  }

  abstract calcularCosto(codigo: string): number;

  public getSintomas(): string {
    return this.sintomas;
  }
}

class ConsultaGeneral extends Consulta {
  calcularCosto(codigo: string): number {
    const costoBase = 50;
    const descuento = descuentoEstudiantil(codigo);
    const costoFinal = costoBase - costoBase * (descuento / 100);
    return Number(costoFinal.toFixed(2));
  }
}

class ConsultaEspecialidad extends Consulta {
  calcularCosto(codigo: string): number {
    const costoBase = 90;
    const descuento = descuentoEstudiantil(codigo);
    const costoConDescuento = costoBase - costoBase * (descuento / 100);
    const costoFinal = costoConDescuento - costoConDescuento * 0.03;
    return Number(costoFinal.toFixed(2));
  }
}

abstract class Paciente {
  protected nombre: string;
  protected fechaNacimiento: string;
  protected edad: number;
  protected telefono: string;
  protected responsable: string;
  protected telefonoResponsable: string;

  constructor(nombre: string,fechaNacimiento: string, edad: number,telefono: string, responsable: string, telefonoResponsable: string,) {
    this.nombre = nombre;
    this.fechaNacimiento = fechaNacimiento;
    this.edad = edad;
    this.telefono = telefono;
    this.responsable = responsable;
    this.telefonoResponsable = telefonoResponsable;
  }

  public mostrarDatos(): void {
    console.log('\n--- Datos del paciente ---');
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Fecha de nacimiento: ${this.fechaNacimiento}`);
    console.log(`Edad: ${this.edad}`);
    console.log(`Teléfono: ${this.telefono}`);
    console.log(`Responsable: ${this.responsable}`);
    console.log(`Teléfono responsable: ${this.telefonoResponsable}`);
  }
}

class PacienteAdulto extends Paciente {
  public llamar(): void {
    console.log(`Llamando a ${this.nombre} al ${this.telefono}...`);
  }
}

const paciente = new PacienteAdulto('Mario','2005-04-13', 20,'1234-5678','Ana','8765-4321',
);

rl.question('Tipo de consulta (general/especialidad): ', tipo => {
  rl.question('Ingrese los síntomas: ', sintomas => {
    rl.question('Ingrese su código estudiantil: ', codigo => {
      const porcentaje = descuentoEstudiantil(codigo);
      const consulta = tipo.trim().toLowerCase() === 'especialidad'
        ? new ConsultaEspecialidad(sintomas)
        : new ConsultaGeneral(sintomas);

      paciente.mostrarDatos();
      console.log(`Síntomas: ${consulta.getSintomas()}`);
      console.log(`Descuento estudiantil: ${porcentaje}%`);
      console.log(`Costo a cancelar: $${consulta.calcularCosto(codigo)}`);

      rl.close();
    });
  });
});