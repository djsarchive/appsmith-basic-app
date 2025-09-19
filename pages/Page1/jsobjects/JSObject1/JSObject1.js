export default {
	downloadDummy() {
		Query2.run({ offset:0, limit:100 })
		showAlert("Dummy function called")
	},
	getCountryOptions(){
		return get_uniqueCountry.data.map(dt => ({
			label: dt.country,
			value: dt.country
		}))
	}
}