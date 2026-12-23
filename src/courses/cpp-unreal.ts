import type { Course } from '../lib/types';

// Modern C++ from learncpp.com (unit 1), then Unreal Engine's C++ from Epic's "Programming with C++" docs (unit 2).
export default {
  id: 'cpp-unreal',
  title: 'C++ for Unreal Engine',
  tagline: 'The C++ you need for Unreal: pointers, classes, memory, then UCLASS, actors and components.',
  icon: 'game-controller',
  color: '#2D6CDF',
  order: 3.7,
  units: [
    {
      id: 'cpp-u1',
      title: 'Modern C++ essentials',
      lessons: [
        {
          id: 'cpp-1-1',
          title: 'Types, variables and functions',
          steps: [
            {
              type: 'learn',
              title: 'A compiled, typed language',
              text: `C++ is **compiled**: the compiler turns your source into machine code before it runs, and refuses code whose types do not match. Unreal games are written in C++ for that speed.

Every variable has a type fixed when it is declared:

- \`int\` whole numbers, \`float\` / \`double\` decimals, \`bool\` true or false, \`char\` one character;
- \`auto\` lets the compiler deduce the type from the value;
- \`const\` makes a value read-only after it is set.

Unreal adds fixed-size names for numbers: \`int32\`, \`uint8\`, \`int64\`. Same idea, guaranteed size on every platform.`,
              code: 'int lives = 3;\nfloat speed = 600.0f;   // f = float literal\nconst bool bIsAlive = true;\nauto score = 0;          // int',
            },
            {
              type: 'learn',
              title: 'Functions',
              text: `A function states its **return type**, its name and the type of each parameter. \`void\` means it returns nothing.

A function must be **declared before it is used**. In a real project, the declaration goes in a header (\`.h\`) and the body in a source file (\`.cpp\`); Unreal follows this split for every class.`,
              code: 'float Damage(float base, float multiplier) {\n    return base * multiplier;\n}',
            },
            {
              type: 'choice',
              prompt: 'Which literal is a float, not a double?',
              options: ['600.0f', '600.0', '600'],
              answer: 0,
              explanation: 'Without the f suffix, 600.0 is a double and 600 an int. Unreal mostly uses float (and double for world positions since UE5).',
            },
            {
              type: 'choice',
              prompt: 'What does `const int MaxAmmo = 30;` guarantee?',
              options: ['MaxAmmo can never be changed after this line', 'MaxAmmo is shared by every object', 'MaxAmmo is computed at run time only'],
              answer: 0,
              explanation: 'const = read-only. The compiler rejects any later assignment.',
            },
          ],
        },
        {
          id: 'cpp-1-2',
          title: 'References and pointers',
          steps: [
            {
              type: 'learn',
              title: 'References: another name',
              text: `By default C++ **copies** arguments into a function. A **reference** (\`Type&\`) is another name for an existing variable: no copy, and changes go to the original.

- \`void Heal(int& hp)\` changes the caller's variable;
- \`const FString& Name\` avoids copying a big object while keeping it read-only. Unreal passes most structs and strings this way.`,
              code: 'void AddOne(int& n) { n += 1; }\n\nint x = 1;\nAddOne(x);   // x is now 2',
            },
            {
              type: 'learn',
              title: 'Pointers: an address',
              text: `A **pointer** (\`Type*\`) holds the address of an object.

- \`&x\` gives the address of \`x\`; \`*p\` reads the object at that address;
- \`p->Health\` is short for \`(*p).Health\`;
- a pointer can be \`nullptr\` (points to nothing): **always check before using it**.

Unreal hands you pointers everywhere: \`AActor*\`, \`UStaticMeshComponent*\`… A crash on a null pointer is the most common Unreal bug.`,
              code: 'int hp = 100;\nint* p = &hp;\n*p = 50;          // hp is now 50\nif (p != nullptr) { /* safe */ }',
            },
            {
              type: 'choice',
              prompt: '`Enemy` is an `AEnemy*`. How do you call its `TakeHit()` method?',
              options: ['Enemy->TakeHit()', 'Enemy.TakeHit()', '&Enemy.TakeHit()'],
              answer: 0,
              explanation: 'On a pointer, use ->. The dot is for an object or a reference.',
            },
            {
              type: 'choice',
              prompt: 'Why write `void Print(const FString& Text)` instead of `void Print(FString Text)`?',
              options: ['To avoid copying the string, while keeping it read-only', 'So that Print can change the caller’s string', 'Because strings cannot be copied'],
              answer: 0,
              explanation: 'const & = no copy and no change. The usual way to pass anything bigger than a number.',
            },
          ],
        },
        {
          id: 'cpp-1-3',
          title: 'Classes and constructors',
          steps: [
            {
              type: 'learn',
              title: 'class, members, access',
              text: `A **class** groups data (member variables) and functions (methods).

- \`public:\` members can be used from outside, \`private:\` ones only inside the class, \`protected:\` also in derived classes;
- a **constructor** has the class's name and no return type: it sets the starting values;
- the **initializer list** (\`: Health(100)\`) sets members before the body runs.

\`struct\` is the same as \`class\`, but public by default. Unreal uses \`struct\` (prefix **F**) for plain data and \`class\` for objects.`,
              code: 'class Weapon {\npublic:\n    Weapon(int damage) : Damage(damage) {}\n    int GetDamage() const { return Damage; }\nprivate:\n    int Damage;\n};',
            },
            {
              type: 'learn',
              title: 'const methods',
              text: 'A method marked `const` after its parameters promises **not to change** the object. Getters are const: `int GetDamage() const`. You can only call const methods on a const object or reference.',
            },
            {
              type: 'choice',
              prompt: 'A member declared under `private:` can be used…',
              options: ['only inside the class’s own methods', 'anywhere in the same file', 'by derived classes too'],
              answer: 0,
              explanation: 'Derived classes need protected:. private keeps the data behind the class’s methods (encapsulation).',
            },
            {
              type: 'order',
              prompt: 'Put this class declaration in order:',
              options: ['class Door {', 'public:', '    void Open();', 'private:', '    bool bIsOpen = false;', '};'],
              explanation: 'Unreal’s style puts the public interface first and the data last. Don’t forget the ; after the closing brace.',
            },
          ],
        },
        {
          id: 'cpp-1-4',
          title: 'Inheritance and virtual functions',
          steps: [
            {
              type: 'learn',
              title: 'Deriving a class',
              text: `\`class Player : public Character\` creates a **derived** class: it gets every member of \`Character\` and can add its own. All of Unreal is built this way: \`ACharacter\` derives from \`APawn\`, which derives from \`AActor\`, which derives from \`UObject\`.

A **virtual** function can be redefined (overridden) in a derived class. Called through a pointer to the base class, the **derived** version runs. Mark the redefinition with \`override\`: the compiler then checks that it really overrides something.`,
              code: 'class Character {\npublic:\n    virtual ~Character() = default;\n    virtual int Speed() const { return 400; }\n};\nclass Sprinter : public Character {\npublic:\n    int Speed() const override { return 800; }\n};',
            },
            {
              type: 'learn',
              title: 'Calling the parent: Super',
              text: 'Inside an override, `Character::Speed()` calls the base version. Unreal defines **`Super`** as an alias of the parent class, so you write `Super::BeginPlay();` at the top of your own `BeginPlay()`. Forgetting it skips the engine’s own setup.',
            },
            {
              type: 'choice',
              prompt: 'What does `override` add?',
              options: ['A compile error if the function does not override a virtual of the base class', 'It makes the function virtual in the base class', 'It calls the base version automatically'],
              answer: 0,
              explanation: 'A typo in the name or a missing const would otherwise create a new, unrelated function silently.',
            },
            {
              type: 'choice',
              prompt: 'In your `AMyActor::BeginPlay()`, what should come first?',
              options: ['Super::BeginPlay();', 'delete this;', 'AActor::AActor();'],
              answer: 0,
              explanation: 'Super::BeginPlay() lets the engine run its own BeginPlay (components, Blueprint event) before your code.',
            },
          ],
        },
        {
          id: 'cpp-1-5',
          title: 'Memory and smart pointers',
          steps: [
            {
              type: 'learn',
              title: 'Stack, heap and RAII',
              text: `Local variables live on the **stack** and are destroyed at the end of their block. \`new\` creates an object on the **heap**: it lives until someone calls \`delete\`. Forget it and you leak memory; do it twice and you crash.

Modern C++ avoids raw \`new\`/\`delete\` with **RAII**: an object that owns a resource frees it in its destructor.

- \`std::unique_ptr<T>\` (Unreal: \`TUniquePtr\`) — one owner, freed automatically, can be **moved** but not copied;
- \`std::shared_ptr<T>\` (Unreal: \`TSharedPtr\`) — shared owners, freed when the last one goes.

These are for plain C++ objects. **UObjects are different**: the engine's garbage collector frees them (unit 2).`,
              code: 'auto Save = std::make_unique<SaveData>();\nSave->Level = 3;\n// freed automatically at the end of the scope',
            },
            {
              type: 'choice',
              prompt: 'Which pointer frees its object when the last of several owners disappears?',
              options: ['std::shared_ptr / TSharedPtr', 'std::unique_ptr / TUniquePtr', 'A raw pointer'],
              answer: 0,
              explanation: 'shared_ptr counts its owners. unique_ptr has exactly one; a raw pointer owns nothing.',
            },
            {
              type: 'choice',
              prompt: 'How do you hand a `std::unique_ptr` to another owner?',
              options: ['std::move(ptr)', 'Copy it: auto b = a;', 'Call ptr.copy()'],
              answer: 0,
              explanation: 'A unique_ptr cannot be copied (there would be two owners). std::move transfers ownership and leaves the source empty.',
            },
          ],
        },
        {
          id: 'cpp-1-6',
          title: 'Containers, templates and lambdas',
          steps: [
            {
              type: 'learn',
              title: 'Containers and templates',
              text: `A **template** is code written for any type: \`std::vector<int>\`, \`std::vector<std::string>\`… The type goes between \`< >\`.

Standard containers and their Unreal versions:

- \`std::vector\` → **\`TArray\`** (a growable array);
- \`std::unordered_map\` → **\`TMap\`** (key → value);
- \`std::unordered_set\` → **\`TSet\`**.

Unreal uses its own containers in gameplay code (they work with reflection and Blueprints), but they behave the same way.`,
              code: 'std::vector<int> scores = {10, 30, 20};\nscores.push_back(40);\nfor (int s : scores) { /* range-based for */ }',
            },
            {
              type: 'learn',
              title: 'Lambdas',
              text: 'A **lambda** is a function written inline: `[capture](params) { body }`. The capture list says which outside variables it can use: `[&]` by reference, `[=]` by copy, `[this]` the current object. Unreal uses lambdas for sorting, timers and delegates.',
              code: 'int limit = 15;\nauto high = std::count_if(scores.begin(), scores.end(),\n    [limit](int s) { return s > limit; });',
            },
            {
              type: 'choice',
              prompt: 'What is the Unreal equivalent of `std::vector<AActor*>`?',
              options: ['TArray<AActor*>', 'TMap<AActor*>', 'FString<AActor*>'],
              answer: 0,
              explanation: 'TArray is Unreal’s growable array. TMap needs a key and a value type.',
            },
            {
              type: 'input',
              prompt: 'Which capture list lets a lambda use every outside variable by reference?',
              answers: ['[&]'],
              explanation: '[&] captures by reference, [=] by copy. Prefer naming what you capture ([&total]) in real code.',
            },
          ],
        },
      ],
    },
    {
      id: 'cpp-u2',
      title: 'Unreal Engine C++',
      lessons: [
        {
          id: 'cpp-2-1',
          title: 'Unreal classes and naming',
          steps: [
            {
              type: 'learn',
              title: 'Reflection: UCLASS and GENERATED_BODY',
              text: `Standard C++ cannot list a class's properties at run time. Unreal adds this **reflection** with macros that its **Unreal Header Tool** reads before compiling:

- \`UCLASS()\` before the class, \`GENERATED_BODY()\` as the first line inside;
- the header includes \`MyActor.generated.h\` **last**;
- \`MYGAME_API\` exports the class from its module.

Reflection is what lets the editor show your variables, Blueprints call your functions, and the garbage collector find your objects.`,
              code: '#pragma once\n#include "CoreMinimal.h"\n#include "GameFramework/Actor.h"\n#include "MyActor.generated.h"\n\nUCLASS()\nclass MYGAME_API AMyActor : public AActor\n{\n    GENERATED_BODY()\npublic:\n    AMyActor();\n};',
            },
            {
              type: 'learn',
              title: 'Name prefixes',
              text: `Unreal's coding standard gives every type a prefix (the header tool even checks some):

- **A** — Actors, objects placed in the level (\`ACharacter\`);
- **U** — other UObjects, including components (\`UStaticMeshComponent\`);
- **F** — plain structs (\`FVector\`, \`FString\`);
- **E** — enums, **I** — interfaces, **T** — templates (\`TArray\`);
- **b** — booleans (\`bIsDead\`).

Names use PascalCase: \`MaxHealth\`, not \`max_health\`.`,
            },
            {
              type: 'choice',
              prompt: 'Which name follows Unreal’s convention for a component class?',
              options: ['UHealthComponent', 'AHealthComponent', 'FHealthComponent'],
              answer: 0,
              explanation: 'Components are UObjects but not Actors: prefix U.',
            },
            {
              type: 'choice',
              prompt: 'Where must `#include "MyActor.generated.h"` go?',
              options: ['Last, after every other include', 'First, before CoreMinimal.h', 'In the .cpp file only'],
              answer: 0,
              explanation: 'The generated header must be the last include of the .h, or the header tool reports an error.',
            },
            {
              type: 'input',
              prompt: 'Which prefix does Unreal give to a boolean member, as in `_IsDead`?',
              answers: ['b'],
              explanation: 'bIsDead, bCanJump… a lowercase b.',
            },
          ],
        },
        {
          id: 'cpp-2-2',
          title: 'UPROPERTY and UFUNCTION',
          steps: [
            {
              type: 'learn',
              title: 'Exposing variables: UPROPERTY',
              text: `\`UPROPERTY(...)\` before a member makes it visible to the engine. The specifiers say how:

- \`EditAnywhere\` — editable in the Details panel, on the class and on each placed instance;
- \`EditDefaultsOnly\` — only on the class (the Blueprint defaults);
- \`VisibleAnywhere\` — shown but read-only (typical for components);
- \`BlueprintReadOnly\` / \`BlueprintReadWrite\` — usable from Blueprint graphs;
- \`Category = "Combat"\` — groups it in the editor.

A UPROPERTY pointer to a UObject also tells the **garbage collector** that you are using that object.`,
              code: 'UPROPERTY(EditAnywhere, BlueprintReadWrite, Category = "Combat")\nfloat MaxHealth = 100.f;',
            },
            {
              type: 'learn',
              title: 'Exposing functions: UFUNCTION',
              text: `- \`BlueprintCallable\` — a node Blueprints can call;
- \`BlueprintPure\` — a node with no execution pin (a getter, no side effects);
- \`BlueprintImplementableEvent\` — declared in C++, **implemented in Blueprint** (no C++ body);
- \`BlueprintNativeEvent\` — C++ default in \`Name_Implementation()\`, Blueprint may override it.

This split is the usual workflow: systems in C++, tuning and content in Blueprint.`,
              code: 'UFUNCTION(BlueprintCallable, Category = "Combat")\nvoid ApplyDamage(float Amount);\n\nUFUNCTION(BlueprintImplementableEvent)\nvoid OnDied();',
            },
            {
              type: 'choice',
              prompt: 'Designers should tune `JumpHeight` per Blueprint class, but not per placed instance. Which specifier?',
              options: ['EditDefaultsOnly', 'EditAnywhere', 'VisibleAnywhere'],
              answer: 0,
              explanation: 'EditDefaultsOnly = class defaults only. EditAnywhere would also allow per-instance edits; VisibleAnywhere is read-only.',
            },
            {
              type: 'choice',
              prompt: 'You want C++ to declare `OnLevelUp()` and the Blueprint to define what it does. Which specifier?',
              options: ['BlueprintImplementableEvent', 'BlueprintPure', 'BlueprintCallable'],
              answer: 0,
              explanation: 'BlueprintImplementableEvent has no C++ body: C++ calls it, the Blueprint implements it.',
            },
          ],
        },
        {
          id: 'cpp-2-3',
          title: 'Actors and components',
          steps: [
            {
              type: 'learn',
              title: 'The life of an Actor',
              text: `An **Actor** is anything placed or spawned in a level. Its main functions:

- **constructor** — set defaults and create components (runs in the editor too: no gameplay here);
- \`BeginPlay()\` — the game starts for this actor;
- \`Tick(float DeltaTime)\` — every frame, if \`PrimaryActorTick.bCanEverTick = true\`. Multiply speeds by \`DeltaTime\` so movement does not depend on the frame rate;
- \`EndPlay()\` / \`Destroy()\` — removal.

New actors come from \`GetWorld()->SpawnActor<AProjectile>(Class, Location, Rotation)\`.`,
              code: 'void AMover::Tick(float DeltaTime)\n{\n    Super::Tick(DeltaTime);\n    AddActorWorldOffset(FVector(Speed * DeltaTime, 0, 0));\n}',
            },
            {
              type: 'learn',
              title: 'Components',
              text: `An actor is built from **components**: a mesh, a collision shape, a light, your own \`UHealthComponent\`… Create them **in the constructor** with \`CreateDefaultSubobject\`, and pick one as the \`RootComponent\` (its transform is the actor's). Others are attached to it.

Composition beats deep inheritance: a health component can go on a player, an enemy and a crate.`,
              code: 'AMyActor::AMyActor()\n{\n    Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));\n    RootComponent = Mesh;\n}',
            },
            {
              type: 'choice',
              prompt: 'Where do you call `CreateDefaultSubobject`?',
              options: ['In the actor’s constructor', 'In BeginPlay', 'In Tick'],
              answer: 0,
              explanation: 'Default subobjects belong to the class defaults: they can only be created in the constructor.',
            },
            {
              type: 'choice',
              prompt: 'Why multiply a speed by `DeltaTime` in Tick?',
              options: ['So movement is the same at 30 and 144 frames per second', 'To make the game run faster', 'Because Tick is called once per second'],
              answer: 0,
              explanation: 'DeltaTime is the time since the last frame: speed × time = distance, whatever the frame rate.',
            },
            {
              type: 'order',
              prompt: 'Order the events in the life of a spawned actor:',
              options: ['Constructor', 'BeginPlay()', 'Tick(DeltaTime), every frame', 'EndPlay()'],
              explanation: 'Constructor (defaults), BeginPlay (game starts), Tick (each frame), EndPlay (removed).',
            },
          ],
        },
        {
          id: 'cpp-2-4',
          title: 'Unreal containers and strings',
          steps: [
            {
              type: 'learn',
              title: 'TArray, TMap, TSet',
              text: `- \`TArray<T>\`: \`Add\`, \`Remove\`, \`Num()\` (the size), \`Contains\`, \`IsValidIndex(i)\`, range-based for;
- \`TMap<K, V>\`: \`Add(Key, Value)\`, \`Find(Key)\` returns a **pointer** (\`nullptr\` if absent), \`Contains\`;
- \`TSet<T>\`: unique values.

Removing items while looping over a TArray skips elements: loop backwards, or use \`RemoveAll\` with a lambda.`,
              code: 'TMap<FName, int32> Ammo;\nAmmo.Add(TEXT("Pistol"), 12);\nif (int32* Count = Ammo.Find(TEXT("Pistol"))) { *Count -= 1; }',
            },
            {
              type: 'learn',
              title: 'Three string types',
              text: `- **FString** — a normal, editable string: build messages, file paths. \`FString::Printf(TEXT("HP: %d"), Health)\`;
- **FName** — an identifier, compared very fast, case-insensitive: socket names, row names, tags;
- **FText** — text **shown to players**, which can be translated. Use \`NSLOCTEXT\` / \`LOCTEXT\`.

Write string literals with \`TEXT("…")\` so they use the engine's character type.`,
            },
            {
              type: 'choice',
              prompt: 'Which type for a menu label players read, that must be translated?',
              options: ['FText', 'FName', 'FString'],
              answer: 0,
              explanation: 'Only FText goes through localization.',
            },
            {
              type: 'choice',
              prompt: 'What does `TMap::Find` return when the key is missing?',
              options: ['nullptr', 'A default value', 'It throws an exception'],
              answer: 0,
              explanation: 'Find returns a pointer to the value, or nullptr: check it before using it. (Unreal code does not use exceptions.)',
            },
          ],
        },
        {
          id: 'cpp-2-5',
          title: 'Garbage collection and safe pointers',
          steps: [
            {
              type: 'learn',
              title: 'Who frees UObjects?',
              text: `You never \`delete\` a UObject. Unreal's **garbage collector** frees objects that nothing references anymore. "Referenced" means: pointed to by a **UPROPERTY**, held in a UPROPERTY TArray, or part of the level.

- a raw \`UObject*\` member **without** UPROPERTY is invisible to the collector: the object can be freed and your pointer **dangles**;
- create UObjects with \`NewObject<UMyObject>(Outer)\`, actors with \`SpawnActor\`;
- UE5 uses \`TObjectPtr<T>\` for UPROPERTY members.`,
              code: 'UPROPERTY()\nTObjectPtr<UInventory> Inventory;   // kept alive\n\nUInventory* Temp;                   // NOT seen by the GC: may dangle',
            },
            {
              type: 'learn',
              title: 'Weak pointers and IsValid',
              text: `- \`TWeakObjectPtr<AActor> Target\` — points to an actor **without keeping it alive**; \`Target.Get()\` returns \`nullptr\` once it is destroyed;
- \`IsValid(Ptr)\` — true only if the pointer is non-null **and** the object is not being destroyed. Prefer it to \`Ptr != nullptr\` for actors;
- \`Cast<AEnemy>(Actor)\` — converts safely, returns \`nullptr\` if the actor is not an AEnemy.`,
              code: 'if (AEnemy* Enemy = Cast<AEnemy>(OtherActor))\n{\n    Enemy->TakeHit(10.f);\n}',
            },
            {
              type: 'choice',
              prompt: 'A member `UMaterialInstance* Mat;` without UPROPERTY points to an object nothing else uses. What can happen?',
              options: ['The GC frees it and Mat dangles', 'The object lives forever', 'The compiler refuses the code'],
              answer: 0,
              explanation: 'Without UPROPERTY the collector does not see the reference. Add UPROPERTY() (or keep it in another referenced place).',
            },
            {
              type: 'choice',
              prompt: 'A turret follows a target that can die at any time, and must not keep it alive. Which pointer?',
              options: ['TWeakObjectPtr<AActor>', 'UPROPERTY() TObjectPtr<AActor>', 'TSharedPtr<AActor>'],
              answer: 0,
              explanation: 'A weak pointer observes without owning, and becomes null when the target is destroyed. TSharedPtr is for non-UObject types.',
            },
          ],
        },
        {
          id: 'cpp-2-6',
          title: 'Gameplay: delegates, timers, input, logs',
          steps: [
            {
              type: 'learn',
              title: 'Delegates: events',
              text: `A **delegate** stores functions to call later: an event. A health component broadcasts "died", and the UI, the score and the sound all listen, without the component knowing them.

- declare: \`DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FOnDied, AActor*, Killer);\`
- expose: \`UPROPERTY(BlueprintAssignable) FOnDied OnDied;\`
- listen: \`Health->OnDied.AddDynamic(this, &AMyHUD::HandleDied);\` (the handler must be a UFUNCTION);
- fire: \`OnDied.Broadcast(Killer);\``,
            },
            {
              type: 'learn',
              title: 'Timers, input and logs',
              text: `- **Timers** replace counting time in Tick: \`GetWorldTimerManager().SetTimer(Handle, this, &AMine::Explode, 2.f, false);\`
- **Enhanced Input**: Input Actions and Mapping Contexts are assets; in \`SetupPlayerInputComponent\` you bind them: \`Input->BindAction(JumpAction, ETriggerEvent::Started, this, &AHero::Jump);\`
- **Logs**: \`UE_LOG(LogTemp, Warning, TEXT("HP left: %f"), Health);\` and on screen \`GEngine->AddOnScreenDebugMessage\`.`,
            },
            {
              type: 'choice',
              prompt: 'What is the main benefit of a delegate for `OnDied`?',
              options: ['The health component does not need to know who reacts to the death', 'It makes the code run faster', 'It replaces garbage collection'],
              answer: 0,
              explanation: 'Listeners subscribe themselves: low coupling, like the Observer pattern.',
            },
            {
              type: 'choice',
              prompt: 'A mine must explode 2 seconds after being triggered. Best tool?',
              options: ['A timer with SetTimer', 'A counter in Tick', 'A for loop with sleep'],
              answer: 0,
              explanation: 'Timers do not cost a Tick every frame and are cleaned up with the actor. Never block the game thread with a sleep.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'learncpp.com – free modern C++ tutorial', url: 'https://www.learncpp.com/' },
    { title: 'Epic – Programming with C++ in Unreal Engine', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/programming-with-cplusplus-in-unreal-engine' },
    { title: 'Epic – C++ coding standard', url: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/epic-cplusplus-coding-standard-for-unreal-engine' },
    { title: 'Compiler Explorer (runs the exercises)', url: 'https://godbolt.org/' },
  ],
} satisfies Course;
