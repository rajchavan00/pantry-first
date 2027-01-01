# Pantry First

[Plan dinners](https://rajchavan00.github.io/pantry-first/) · [Recipe data and search](model.js) · [Tests](test.js)

**Six portions, three dinners.** Cook palak paneer first and the remaining ingredients can make only one more dinner. Pick spinach dal, a paneer roll and tomato rice instead and all six portions get used.

## The problem

The [EPA's Food Too Good to Waste workshop](https://www.epa.gov/sites/default/files/2021-05/documents/ftgtw_workshoppresentation_2021-may-final-for_web_with_notes.pdf#page=23) suggests checking what you have before planning a shop. I turned that into a scheduling problem. Which meals fit both the available portions and the days you want to use them?

## Try the sample pantry

These are synthetic planning inputs. A target day is a personal preference, with day 1 meaning today.

| Ingredient | Portions | Target day |
| --- | ---: | ---: |
| Spinach | 1 | 1 |
| Paneer | 1 | 2 |
| Tomato | 1 | 3 |
| Dal | 1 | 4 |
| Roti | 1 | 5 |
| Rice | 1 | 6 |

Set paneer to zero. The best plan now covers two nights. Reset and make every target day 1. Only the first dinner fits.

## Why search the combinations?

A recipe that uses the most ingredients tonight can leave fewer options tomorrow. I use backtracking to try each feasible meal, subtract its portions, plan the next night and restore the stock. The planner ranks schedules by dinners covered, then portions used that are due within the planning window, then total portions used. Recipe order breaks remaining ties.

The search can grow exponentially. Seven recipes and five nights cap it at 16,807 full sequences before pruning. Recipes may repeat. Each recipe uses one portion per listed ingredient and assumes basics like spices are available.

## End goal

Give someone a short, achievable dinner plan and an explicit list of leftovers before they shop. This model does not evaluate food safety, nutrition or dietary restrictions.

## Run locally

Download the repository and open [index.html](index.html) in a browser. The example data is editable and resets on reload. Calculations run locally. Run `node test.js` with Node.js 18+ to check the model. No packages are required.
