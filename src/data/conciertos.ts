export interface Concierto {
	fecha: string;
	lugar: string;
	localidad: string;
	ficticio: boolean;
}

export const conciertos: Concierto[] = [
	{
		fecha: '2027-03-13',
		lugar: 'Teatro del Ejemplo',
		localidad: 'Girona',
		ficticio: true,
	},
	{
		fecha: '2027-01-23',
		lugar: 'Sala Inventada',
		localidad: 'Barcelona',
		ficticio: true,
	},
	{
		fecha: '2027-05-29',
		lugar: 'Auditorio Imaginario',
		localidad: 'Tarragona',
		ficticio: true,
	},
];