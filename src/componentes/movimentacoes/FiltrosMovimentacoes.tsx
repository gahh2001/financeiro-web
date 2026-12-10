import { Box, Checkbox, Chip, FormControl, InputLabel, MenuItem, OutlinedInput, Select, SelectChangeEvent, Theme, useTheme } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import { accessToken, movementSearchText } from "../../atoms/atom";
import { TipoMovimentacaoEnum } from "../../enums/TipoMovimentacaoEnum";
import { FiltrosMovimentacoesProps } from "../../interfaces/FiltrosMovimentacoesProps";
import { CategoriaMovimentacaoService } from "../../services/CategoriaMovimentacaoService";
import { CategoriaMovimentacao } from "../../types/CategoriaMovimentacao";

const FiltrosMovimentacoes: FC<FiltrosMovimentacoesProps> = (props: FiltrosMovimentacoesProps) => {
	const [categoriasIniciais, setCategoriasIniciais] = useState<CategoriaMovimentacao[]>([]);
	const [categorias, setCategorias] = useState<CategoriaMovimentacao[]>([]);
	const categoriaMovimentacaoService = new CategoriaMovimentacaoService();
	const [accessTokenAtom] = useAtom(accessToken);
	const [searchText] = useAtom(movementSearchText);
	const theme = useTheme();
	const ITEM_HEIGHT = 48;
	const ITEM_PADDING_TOP = 8;
	const MenuProps = {
		PaperProps: {
			style: {
			maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
			width: 250,
			},
		},
	};

	function getStyles(name: string, personName: readonly string[], theme: Theme) {
		return {
		 fontWeight: personName.includes(name)
			? theme.typography.fontWeightMedium
			: theme.typography.fontWeightRegular,
		};
	}

	const handleChangeTipo = (event: SelectChangeEvent) => {
		props.setTipo(event.target.value);
	};

	const handleChangeCategorias = (event: SelectChangeEvent<typeof props.categorias>) => {
		const { target: { value }} = event;
		const newValue = typeof value === 'string' ? value.split(',') : value;
		let updatedCategorias = newValue.includes("Todas") && newValue.length > 1 
			? newValue.filter((categoria) => categoria !== "Todas") 
			: newValue;
		if (!newValue.length) {
			updatedCategorias = ["Todas"];
		}
		props.setCategorias(updatedCategorias);
	};

	useEffect(() => {
		const buscaCategorias = async () => {
			try {
				if (accessTokenAtom !== "") {
					const categorias = await categoriaMovimentacaoService
						.obtemCategoriasPorTipoMovimentacaoEConta(TipoMovimentacaoEnum.TODOS);
					if (categorias?.data) {
						setCategoriasIniciais(categorias.data);
					}
				}
			} catch (error) {
				console.log("erro ao carregar categorias");
			}
		}
		buscaCategorias();
	}, []);

	useEffect(() => {
		if (props.tipo === "TODOS") {
			setCategorias(categoriasIniciais);
			return;
		}
		setCategorias(categoriasIniciais.filter(categoria =>
			categoria.tipoMovimentacao === props.tipo
		));
		handleChangeCategorias({
			target: { value: ["Todas"] }
		} as SelectChangeEvent<typeof props.categorias>);
	}, [props.tipo, categoriasIniciais]);

	return (
		<div className="filtros">
			<div className="filtro">
				<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="pt-br">
					<DatePicker
						label="De"
						disabled={Boolean(searchText)}
						value={props.dataInicio}
						defaultValue={props.dataInicio}
						onChange={(newValue) => props.setDataInicio(newValue)}
						slotProps={{ textField: { size: "small", fullWidth: true } }}
					/>
				</LocalizationProvider>
			</div>
			<div className="filtro">
				<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="pt-br">
					<DatePicker
						label="Até"
						disabled={Boolean(searchText)}
						value={props.dataFim}
						defaultValue={props.dataFim}
						onChange={(newValue) => props.setDataFim(newValue)}
						slotProps={{ textField: { size: "small", fullWidth: true } }}
					/>
				</LocalizationProvider>
			</div>
			<div className="filtro">
				<FormControl
					fullWidth
					size="small"
				>
					<InputLabel
						id="demo-simple-select-helper-label"
					>
						Tipo movimentação
					</InputLabel>
					<Select
						id="select-categoria"
						value={props.tipo}
						label="Tipo movimentação"
						onChange={handleChangeTipo}
						required={true}
					>
						<MenuItem
							key={"TODOS"}
							value={TipoMovimentacaoEnum.TODOS.toString()}
						>
							Todos
						</MenuItem>
						<MenuItem
							key={"POSITIVAS"}
							value={TipoMovimentacaoEnum.POSITIVO.toString()}
						>
							Rendimentos
						</MenuItem>
						<MenuItem
							key={"NEGATIVAS"}
							value={TipoMovimentacaoEnum.NEGATIVO.toString()}
						>
							Despesas
						</MenuItem>
					</Select>
				</FormControl>
			</div>
			<div className="filtro">
				<FormControl fullWidth size="small">
					<InputLabel id="demo-multiple-chip-label">Categorias</InputLabel>
					<Select
						size="small"
						labelId="demo-multiple-chip-label"
						label="Categorias"
						id="demo-multiple-chip"
						multiple
						value={props.categorias}
						onChange={handleChangeCategorias}
						input={<OutlinedInput id="select-multiple-chip" label="Categorias" />}
						renderValue={(selected) => (
							<Box sx={{ display: 'flex', flexWrap: 'nowrap', gap: 0.5, overflow: 'hidden' }}>
								<Chip size="small" label={selected[0]} sx={{ minWidth: 0 }} />
								{selected.length > 1 && <Chip size="small" label={`+${selected.length - 1}`} />}
							</Box>
						)}
						MenuProps={MenuProps}
					>
						{obtemSelectCategorias(categorias)}
					</Select>
				</FormControl>
			</div>
		</div>
	);

	function obtemSelectCategorias(categoriasReceived: CategoriaMovimentacao[]) {
		return categoriasReceived.map((categ, index) => (
			<MenuItem
				key={index}
				value={categ.nomeCategoria.toString()}
				style={getStyles(categ.nomeCategoria, props.categorias, theme)}
			>
				<Checkbox checked={props.categorias.includes(categ.nomeCategoria)} />
				{categ.nomeCategoria}
			</MenuItem>
		));
	}
}

export default FiltrosMovimentacoes;