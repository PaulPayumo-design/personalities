import { useState } from 'react';
import {
	Box,
	Button,
	Card,
	CardActions,
	CardContent,
	CardMedia,
	Collapse,
	Container,
	Divider,
	IconButton,
	Paper,
	Stack,
	Typography,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

const personalities = [
	{
		id: 1,
		year: 2016,
		fullName: ' Amanda Nunes',
		title: 'Heavyweight Champion',
		subtitle: 'ufc 285 – Las Vegas, Nevada',
		imageUrl: '/2016 Amanda nunes.jpg',
		description:
			' Won the Women’s Bantamweight title at UFC 200. Began one of the most dominant championship runs in UFC history.',
	},
	{
		id: 2,
		year: 2017,
		fullName: 'Stipe Miocic ',
		title: 'Heavyweight Champion',
		subtitle: '2017 UFC Heavyweight Championship – Las Vegas',
		imageUrl: '/2017 Stipe Miocic.jpg',
		description:
			'Stipe Miocic became the UFC Heavyweight Champion after defeating Daniel Cormier in 2017. His powerful striking and dominant ground game made him one of the most feared fighters in the division.',
	},
	{
		id: 3,
		year: 2018,
		fullName: ' Khabib Nurmagomedov',
		title: 'UFC Lightweight Champion',
		subtitle: '2018 UFC Lightweight Championship – Las Vegas',
		imageUrl: '/2018 Khabib Nurmagomedov.jpg',
		description:
			'Khabib Nurmagomedov became the UFC Lightweight Champion after defeating Conor McGregor in 2018. His exceptional grappling and striking skills, combined with his intimidating presence, made him one of the most dominant fighters in the division.',
	},
	{
		id: 4,
		year: 2019,
		fullName: ' Israel Adesanya',
		title: 'UFC Middleweight Champion',
		subtitle: '2019 UFC Middleweight Championship – Las Vegas',
		imageUrl: '/2019 Israel Adesanya.jpg',
		description:
			'Israel Adesanya became the UFC Middleweight Champion after defeating Kelvin Gastelum in 2019. His exceptional striking and grappling skills, combined with his aggressive fighting style, made him one of the most dominant fighters in the division.',
	},
	{
		id: 5,
		year: 2020,
		fullName: 'Kamaru Usman',
		title: 'UFC Welterweight Champion',
		subtitle: '2020 UFC Welterweight Championship – Las Vegas',
		imageUrl: '/2020 Kamaru Usman.jpg',
		description:
			'Kamaru Usman became the UFC Welterweight Champion after defeating Colby Covington in 2020. His exceptional grappling and striking skills, combined with his aggressive fighting style, made him one of the most dominant fighters in the division.',
	},
	{
		id: 6,
		year: 2021,
		fullName: 'Francis Ngannou',
		title: 'Heavyweight Champion',
		subtitle: '2021 UFC Heavyweight Championship – Las Vegas',
		imageUrl: '/2021 Francis Ngannou.jpg',
		description:
			'Francis Ngannou became the UFC Heavyweight Champion after defeating Stipe Miocic in 2021. His exceptional striking and ground game, combined with his intimidating presence, made him one of the most dominant fighters in the division.',
	},
	{
		id: 7,
		year: 2022,
		fullName: 'Islam Makhachev ',
		title: 'UFC Lightweight Champion',
		subtitle: '2022 UFC Lightweight Championship – Las Vegas',
		imageUrl: '/2022 Islam Makhachev.jpg',
		description:
			'Islam Makhachev became the UFC Lightweight Champion after defeating Charles Oliveira in 2022. His exceptional grappling and striking skills, combined with his aggressive fighting style, made him one of the most dominant fighters in the division.',
	},
	{
		id: 8,
		year: 2023,
		fullName: 'Alex Pereira',
		title: 'UFC Middleweight Champion',
		subtitle: '2023 UFC Middleweight Championship – Las Vegas',
		imageUrl: '/2023 Alex Pereira.jpg',
		description:
			'Alex Pereira became the UFC Middleweight Champion after defeating Kelvin Gastelum in 2023. His exceptional striking and grappling skills, combined with his aggressive fighting style, made him one of the most dominant fighters in the division.',
	},
	{
		id: 9,
		year: 2024,
		fullName: 'Dricus du Plessis',
		title: 'UFC Heavyweight Champion',
		subtitle: '2024 UFC Heavyweight Championship – Las Vegas',
		imageUrl: '/2024 Dricus du Plessis.jpg',
		description:
			'Dricus du Plessis became the UFC Heavyweight Champion after defeating Francis Ngannou in 2024. His exceptional striking and ground game, combined with his intimidating presence, made him one of the most dominant fighters in the division.',
	},
	{
		id: 10,
		year: 2025,
		fullName: 'Tom Aspinal',
		title: 'UFC Heavyweight Champion',
		subtitle: '2025 UFC Heavyweight Championship – Las Vegas',
		imageUrl: '/2025 Tom Aspinall.jpg',
		description:
			'Established himself as the top Heavyweight after being promoted to undisputed champion.',
	},
];

function App() {
	const [index, setIndex] = useState(0);
	const [expanded, setExpanded] = useState(false);
	const person = personalities[index];

	const heading = 'UFC Heavyweight Champions (2016–2025)';
	const identification = {
		fullName: 'Justine Paul S. Payumo',
		subject: 'Software Development',
		section: 'BSIT-3A',
	};

	const handleNext = () => {
		setIndex((prev) => (prev + 1) % personalities.length);
		setExpanded(false);
	};

	const handleBack = () => {
		setIndex((prev) => (prev === 0 ? personalities.length - 1 : prev - 1));
		setExpanded(false);
	};

	return (
		<Container maxWidth="md" sx={{ py: { xs: 2, sm: 4 } }}>
			<Stack spacing={2}>
				<Box>
					<Typography variant="h4" component="h1" sx={{ fontWeight: 800 }}>
						{heading}
					</Typography>
					<Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
						Showing {person.title} winners • {person.subtitle}
					</Typography>
				</Box>

				<Paper variant="outlined" sx={{ p: 2 }}>
					<Box
						sx={{
							display: 'grid',
							gridTemplateColumns: { xs: '1fr', sm: '160px 1fr' },
							columnGap: 2,
							rowGap: 0.5,
						}}
					>
						<Typography variant="body2" color="text.secondary">
							Full Name
						</Typography>
						<Typography variant="body2" sx={{ fontWeight: 600 }}>
							{identification.fullName}
						</Typography>
						<Typography variant="body2" color="text.secondary">
							Subject
						</Typography>
						<Typography variant="body2" sx={{ fontWeight: 600 }}>
							{identification.subject}
						</Typography>
						<Typography variant="body2" color="text.secondary">
							Section
						</Typography>
						<Typography variant="body2" sx={{ fontWeight: 600 }}>
							{identification.section}
						</Typography>
					</Box>
				</Paper>

				<Card variant="outlined" sx={{ overflow: 'hidden' }}>
					<CardMedia
						component="img"
						image={person.imageUrl}
						alt={person.fullName}
						sx={{
							height: { xs: 360, sm: 520 },
							objectFit: 'contain',
							bgcolor: 'background.default',
						}}
					/>
					<CardContent>
						<Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.15 }}>
							{person.fullName}{' '}
							<Box component="span" sx={{ color: 'text.secondary', fontWeight: 700 }}>
								({person.year})
							</Box>
						</Typography>
						<Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
							{index + 1} of {personalities.length} • {person.subtitle}
						</Typography>
					</CardContent>

					<CardActions sx={{ px: 2, pb: 2, pt: 0, justifyContent: 'space-between' }}>
						<Box sx={{ display: 'flex', gap: 1 }}>
							<IconButton aria-label="Previous" onClick={handleBack}>
								<ArrowBackRoundedIcon />
							</IconButton>
							<IconButton aria-label="Next" onClick={handleNext}>
								<ArrowForwardRoundedIcon />
							</IconButton>
						</Box>
						<Button
							variant="contained"
							onClick={() => setExpanded((prev) => !prev)}
							sx={{ textTransform: 'none', fontWeight: 700 }}
						>
							{expanded ? 'Read less' : 'Read more'}
						</Button>
					</CardActions>

					<Collapse in={expanded} timeout="auto" unmountOnExit>
						<Divider />
						<CardContent>
							<Typography variant="body2" sx={{ lineHeight: 1.6, textAlign: 'justify' }}>
								{person.description}
							</Typography>
						</CardContent>
					</Collapse>
				</Card>
			</Stack>
		</Container>
	);
}

export default App;
